export const useAdminProduct = async (id: string) => {
  const { data, error, status, execute, refresh, pending } = await useFetch(
    `/api/admin/product/${id}`,
  );

  const createOrUpdate = async (data: Partial<Product>, files?: File[]) => {
    const isCreating = data.id === 0;
    const formData = new FormData();

    formData.append("data", JSON.stringify(data));

    //Si hay archivos, los agregamos al FormData
    if (files && files.length > 0) {
      files.forEach((file) => {
        formData.append("files", file);
      });
    }

    if (isCreating) {
      //TODO: create endpoint
      const { product } = await $fetch("/api/admin/product", {
        method: "POST",
        body: data,
      });

      return product;
    }

    if (!isCreating) {
      try {
        const { product } = await $fetch(`/api/admin/product/${id}`, {
          method: "PATCH",
          //body: data,
          body: formData,
        });
        //console.log(product);
        //console.log({ hecho: true });

        return product;
      } catch (error) {
        throw createError({
          status: 400,
          message: error instanceof Error ? error.message : "Unknown error",
        });
      }
    }

    throw createError({
      status: 501,
      message: "Product creation or update not implemented",
    });
  };

  return {
    data,
    error,
    status,
    execute,
    pending,

    // Methods
    createOrUpdate,
    refresh,
  };
};
