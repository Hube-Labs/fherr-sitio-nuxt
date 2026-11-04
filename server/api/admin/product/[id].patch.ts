// Form Multipart
import z from "zod";
/*
{
  data: { ...product },
  files: [File1, File2, ...]
}
*/

const bodyShema = z.object({
  slug: z.string().min(1, "Slug is required"),
  name: z.string().min(1, "Name is required"),
  description: z.string().min(1, "Description is required"),
  price: z.number().min(1, "Price is required"),
  images: z.string().min(1, "Images are required"),
  tags: z.string().min(1, "Tags are required"),
});

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, "id") as String;
  const formData = await readMultipartFormData(event);

  if (!formData) {
    throw createError({
      statusCode: 400,
      statusMessage: "Bad Request",
      message: "No form data provided",
    });
  }

  // TODO: procesar los archivos

  let dataString = "";

  for (const part of formData) {
    if (part.name === "data" && part.data) {
      dataString = part.data.toString("utf-8");
      console.log({ dataString });
    }

    // TODO: Leer files
  }

  const body = bodyShema.safeParse(dataString);

  if (!body.success) {
    throw createError({
      statusCode: 400,
      statusMessage: "Bad Request",
      message: "Invalid form data",
    });
  }

  return {};
});
