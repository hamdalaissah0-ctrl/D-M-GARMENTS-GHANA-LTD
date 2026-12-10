create temporary table dm_recovery_results (relation_name text primary key, rows_loaded bigint)
on commit drop;

do $verify$
declare
  entry record;
  fk record;
  restored jsonb;
  expected jsonb;
  columns text[];
  mismatches bigint;
  orphaned boolean;
begin
  for entry in select key as name, value as rows from pg_temp.dm_archive,
    lateral jsonb_each(data->'tables')
  loop
    execute format('create temporary table %I (like public.%I including constraints including indexes) on commit drop', entry.name, entry.name);
    execute format('insert into pg_temp.%I select * from jsonb_populate_recordset(null::public.%I, $1)', entry.name, entry.name) using entry.rows;
    execute format('select coalesce(jsonb_agg(to_jsonb(t)), ''[]''::jsonb) from pg_temp.%I t', entry.name) into restored;
    select array_agg(attname::text order by attname) into columns from pg_attribute
    where attrelid=format('public.%I', entry.name)::regclass and attnum>0 and not attisdropped;
    if exists(select 1 from jsonb_array_elements(entry.rows) r
        where array(select jsonb_object_keys(r) order by 1) is distinct from columns) then
      raise exception 'Column set differs for %', entry.name;
    end if;
    -- A database timestamp and its ISO-8601 archive representation can differ
    -- in spelling. Compare both sides after decoding to the same schema.
    execute format('select coalesce(jsonb_agg(to_jsonb(r)), ''[]''::jsonb) from jsonb_populate_recordset(null::public.%I,$1) r', entry.name)
      into expected using entry.rows;
    select count(*) into mismatches from (
      select value from jsonb_array_elements(expected)
      except all select value from jsonb_array_elements(restored)
    ) missing;
    if mismatches <> 0 or jsonb_array_length(restored) <> jsonb_array_length(entry.rows) then
      raise exception 'Restored values differ for %', entry.name;
    end if;
    insert into pg_temp.dm_recovery_results values (entry.name, jsonb_array_length(restored));
  end loop;

  -- Recheck references between archived tables after all tables have loaded.
  for fk in
    select c.conname, child.relname as child_table, parent.relname as parent_table,
      string_agg(format('a.%I = b.%I', ca.attname, pa.attname), ' and ' order by k.i) as joins,
      string_agg(format('a.%I is not null', ca.attname), ' and ' order by k.i) as present
    from pg_constraint c
    join pg_class child on child.oid=c.conrelid
    join pg_class parent on parent.oid=c.confrelid
    cross join lateral generate_subscripts(c.conkey,1) k(i)
    join pg_attribute ca on ca.attrelid=c.conrelid and ca.attnum=c.conkey[k.i]
    join pg_attribute pa on pa.attrelid=c.confrelid and pa.attnum=c.confkey[k.i]
    where c.contype='f' and child.relnamespace='public'::regnamespace
      and parent.relnamespace='public'::regnamespace
      and child.relname in (select relation_name from pg_temp.dm_recovery_results)
      and parent.relname in (select relation_name from pg_temp.dm_recovery_results)
    group by c.oid, c.conname, child.relname, parent.relname
  loop
    execute format('select exists(select 1 from pg_temp.%I a where %s and not exists(select 1 from pg_temp.%I b where %s))',
      fk.child_table, fk.present, fk.parent_table, fk.joins) into orphaned;
    if orphaned then raise exception 'Missing reference for %', fk.conname; end if;
  end loop;
end;
$verify$;

select count(*) as tables_restored, sum(rows_loaded) as rows_restored
from pg_temp.dm_recovery_results;
