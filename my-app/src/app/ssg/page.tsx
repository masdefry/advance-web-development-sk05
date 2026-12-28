import { cacheLife } from "next/cache";

export async function getActors(){
    const res = await fetch(`https://api.backendless.com/FF4F7AE7-0141-434F-962C-F90EED0FF687/B10FDEE7-6EB2-4210-8530-59CE5AC001DE/data/Actor`)

    if(!res?.ok) throw new Error('Fetch failed'); 

    const data = await res?.json(); // Mengkonversi JSON menjadi object Javascript
    return data; 
}

export default async function SSGPage(){
    'use cache'; 
    cacheLife('max'); 

    const actors = await getActors();
    return(
        <>
            {
                actors?.map((actor, index) => {
                    return(
                        <div>
                            {actor?.firstName}
                        </div>
                    )
                })
            }
        </>
    )
}