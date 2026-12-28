import { cacheLife } from "next/cache";

export async function getActors() {
  const res = await fetch(
    `https://api.backendless.com/FF4F7AE7-0141-434F-962C-F90EED0FF687/B10FDEE7-6EB2-4210-8530-59CE5AC001DE/data/Actor`,
  );

  if (!res?.ok) throw new Error('Fetch failed');

  const data = await res?.json(); // Mengkonversi JSON menjadi object Javascript
  return data;
}

export default async function ISRPage() {
  'use cache';
  cacheLife({
    stale: 60, // cache di browser (detik)
    revalidate: 60, // server memperbarui di background setelah 60 detik
    expire: 3600, // batas maksimal data lama boleh dipakai
  });
  const actors = await getActors();

  return <>
    {
        actors?.map((actor, index) => {
            return(
                <div>
                    {actor?.firstName}
                </div>
            )
        })
    }
  </>;
}
