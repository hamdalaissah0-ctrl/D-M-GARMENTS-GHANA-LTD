// Local copies of the two original D&M catalogue photographs.
const originalMedia = "https://otscslkmvhunzlxfrqse.supabase.co/storage/v1/object/public/media/products/"
const photos = new Map([
  [originalMedia + "school-uniform-green.png", "/store/school-green.webp"],
  [originalMedia + "school-uniform-navy.png", "/store/school-navy.webp"],
])

export function productPhoto(url: string) {
  return photos.get(url) ?? url
}
