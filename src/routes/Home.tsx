import { useEffect, useRef, useState } from "react"
import { fetchData } from "../apis/movieApi";
import type { MoviesProps, GenresCodeProps } from "../apis/movieApi";
import Movies from "../components/Movies";
import calcPanel from "../utils/calcPanel"

function Home() {
    // 로딩
    const [loading, setLoading] = useState(true)

    // API 담길 곳
    const [movies, setMovies] = useState<MoviesProps[]>([])
    const [genres, setGenres] = useState<GenresCodeProps[]>([])

    // 관찰할 DOM
    const IoRef = useRef<(HTMLDivElement | null)[]>([])


    // API요청
    useEffect(()=> {
        async function loadData() {
            try {
                const {movies, genres} = await fetchData()
                setMovies(movies);
                setGenres(genres);
            } catch (err) {
                console.error("API fetch error:", err);
            } finally {
                setLoading(false);
            }
        }

        loadData()
    }, [])

    // 스크롤 방향 파악
    const scrollDirection = useRef<"Up" | "Down">("Down")
    // 이전 스크롤 값
    const prevPageY = useRef<number>(window.scrollY)
    // 스크롤 위치 비교 후 방향 파악
    useEffect(()=> {
        const hanndleScroll = ()=> {
            const currentY = window.scrollY

            scrollDirection.current = prevPageY.current > currentY ? "Up" : "Down";
            prevPageY.current = currentY
            console.log(scrollDirection.current)
        }
        
        window.addEventListener("scroll", hanndleScroll)
        // 언마운트 시 이벤트 제거
        return () => window.removeEventListener("scroll", hanndleScroll)
    }, [])


    // console.log(IoRef.current[0]?.dataset.index)
    // useEffect(()=> {
    //     const observerHandle = () => {

    //     }

    //     const Io = new IntersectionObserver(observerHandle)
    // }, [movies])

    return (
        <div>
            {loading ? 
            (<h1>Loading....</h1>) :
            (<div>
                {movies.map((movie:MoviesProps, index:number) => {
                    const degree = calcPanel.panelDegree(index, movies.length)
                      
                    return (
                        <Movies
                        key={movie.id}
                        num={index}
                        id={movie.id} 
                        coverImg={movie.poster_path}
                        title={movie.title}
                        overview={movie.overview}
                        genre_codes={genres}
                        genre_ids={movie.genre_ids}
                        vote_average={movie.vote_average}
                        vote_count={movie.vote_count}
                        degree={degree}
                        IoRef={(el:HTMLDivElement | null) => {IoRef.current[index] = el}}
                    />
                    )     
                }
            )}
            </div>)}
        </div>
    ) 
}

export default Home