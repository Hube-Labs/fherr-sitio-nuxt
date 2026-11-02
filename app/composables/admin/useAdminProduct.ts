export const useAdminProduct = async (id: string) => {
  const { data, error, status, execute, refresh, pending } = await useFetch(
    `/api/admin/product/${id}`,
  );

  const createOrUpdate = async (data: Partial<Product>, files?: File[]) => {
    const isCreating = data.id === 0;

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
    // const { algo } = await $fetch('', {
    //   method: 'PATCH',
    //   body: data,
    // });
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
