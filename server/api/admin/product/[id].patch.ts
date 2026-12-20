// Form Multipart
import z from "zod";
import prisma from "~~/lib/prisma";
/*
{
  data: { ...product },
  files: [File1, File2, ...]
}
*/

const bodyShema = z.object({
  slug: z.string().min(1),
  name: z.string().min(1),
  description: z.string().min(1),
  price: z.number().min(0),
  images: z.array(z.string()).min(0),
  tags: z.array(z.string()).min(0),
});

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, "id") as string;

  const formData = await readMultipartFormData(event);

  if (!formData) {
    throw createError({
      statusCode: 400,
      statusMessage: "Bad Request",
      message: "No form data provided",
    });
  }

  // TODO: procesar los archivos
  console.log({ formData });

  let dataString = "";

  for (const part of formData) {
    if (part.name === "data" && part.data) {
      dataString = part.data.toString("utf-8");
      console.log({ dataString });
    }

    // TODO: Leer files
  }

  const body = bodyShema.safeParse(JSON.parse(dataString));

  if (!body.success) {
    throw createError({
      statusCode: 400,
      statusMessage: "Bad Request",
      message: "Invalid form data",
    });
  }

  // Confirmar que el producto existe en la base de datos
  const product = await prisma.product.findUnique({
    where: { id: +id },
  });

  if (!product) {
    throw createError({
      status: 404,
      statusMessage: "Product not found",
    });
  }

  const updatedProduct = await prisma.product.update({
    where: { id: +id },
    data: body.data,
  });

  return {
    message: "Product updated successfully",
    product: updatedProduct,
    files: [],
  };
});
