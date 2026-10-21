export const usePaginatedProducts = async () => {
  const { data, error, status, execute, pending } =
    await useFetch("/api/products");

  return {
    data, // Reactiva
  };
};
