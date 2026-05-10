"use client";

import { getMovies } from "@/actions/movies.action";
import { useQuery } from "@tanstack/react-query";

const AllMovies = () => {
    const { data } = useQuery({
        queryKey: ['movies'],
        queryFn: () => getMovies(),
    })
    console.log(data);
    return (
        <div className="grid grid-cols-4 gap-4">
            {data?.data?.map((movie: any) => (
                <div key={movie.id} className="border-2 border-gray-200 rounded-lg p-4">
                    <p>{movie.title}</p>
                    <p>{movie.releaseYear}</p>
                </div>
            ))}
        </div>
    );
};

export default AllMovies;