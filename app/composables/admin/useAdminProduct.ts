export const useAdminProduct = async (id: string) => {
  const { data, error, status, execute, refresh, pending } = await useFetch(
    `/api/admin/product/${id}`,
  );

  const createOrUpdate = async (data: Partial<Product>, files?: File[]) => {
    const isCreating = data.id === 0;
    const formData = new FormData();

    // TODO: form-Multipart data + archivos

    formData.append("data", JSON.stringify(data));

    //form-Multipart data + archivos

    // if (isCreating) {
    //   //TODO: create endpoint
    //   const { algo } = await $fetch('', {
    //     method: 'POST',
    //     body: data,
    //   });

    //   return algo;
    // }

    //TODO: update endpoint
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
