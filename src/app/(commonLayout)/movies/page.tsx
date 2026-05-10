import { getMovies } from "@/actions/movies.action";
import AllMovies from "@/components/modules/Movies/AllMovies";
import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";

const MoviesPage = async () => {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ['movies'],
    queryFn: getMovies,
  });

  return (
    // Neat! Serialization is now as easy as passing props.
    // HydrationBoundary is a Client Component, so hydration will happen there.
    <HydrationBoundary state={dehydrate(queryClient)}>
      <AllMovies />
    </HydrationBoundary>
  );
};

export default MoviesPage;


