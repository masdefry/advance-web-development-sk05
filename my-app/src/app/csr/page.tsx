'use client';
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

 // Wajib ketika membuat component menjadi client

export default function CSRPage(){
    const {data: actorsData} = useQuery({
        queryKey: ['get-actors'],
        queryFn: async() => {
            const res = await axios.get(`https://api.backendless.com/FF4F7AE7-0141-434F-962C-F90EED0FF687/B10FDEE7-6EB2-4210-8530-59CE5AC001DE/data/Actor`);
            console.log(res); 
            return res?.data; 
        }
    });

    return(
        <>
            {actorsData?.map((actor, index) => {
                return(
                    <div>
                        {actor?.firstName}
                    </div>
                )
            })}
        </>
    )
};