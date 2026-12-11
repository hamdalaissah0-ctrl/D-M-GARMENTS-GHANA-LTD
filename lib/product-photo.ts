// Serve optimized copies of the original D&M catalogue photography.
const originalMedia = "https://otscslkmvhunzlxfrqse.supabase.co/storage/v1/object/public/media/"
const photos = new Map([
  [originalMedia + "products/school-uniform-green.png", "/store/school-green.webp"],
  [originalMedia + "products/school-uniform-navy.png", "/store/school-navy.webp"],
])

for (const category of ["reflective-uniforms", "exercise-books", "tshirt-printing", "school-uniforms", "customized-caps"]) {
  photos.set(originalMedia + "categories/" + category + ".png", "/store/categories/" + category + ".webp")
}

export function productPhoto(url: string) {
  return photos.get(url) ?? url
}
