// import PropTypes from "prop-types";
import styled from "styled-components"
import type { GenresCodeProps } from "../apis/movieApi"

const IoBox = styled.div`

`

const ContentBox = styled.div`
    margin: 0 10vw;
    height: 100vh;
`

const RotateBox = styled.div`

`

const ImgBox = styled.div<{degree : number}>`
    position: fixed;
    top: 50vh;
    left: 50vw;
    margin: -250px 0 0 -150px;
    opacity: 0.5;
    transform: ${(props) => `rotateY(${props.degree}deg)`}
`
const MovieImg = styled.img`

`

interface MovieProps {
    num: number;
    id: number;
    coverImg: string;
    title: string;
    overview: string;
    genre_ids: number[];
    vote_average: number;
    vote_count: number;
    degree: number;
    genre_codes: GenresCodeProps[];
    IoRef: (el: HTMLDivElement | null) => void; 
}



function Movies({
    num,
    id,
    coverImg,
    title,
    overview,
    genre_codes,
    genre_ids,
    vote_average,
    vote_count,
    degree,
    IoRef,
} : MovieProps) {

    return(
        <IoBox ref={IoRef} data-index={num}>
            <ContentBox>
                <RotateBox>
                    <ImgBox degree={degree} className="imgBox">
                        <MovieImg src={`http://image.tmdb.org/t/p/w500/${coverImg}`} alt="" className="movie_img" />
                    </ImgBox>
                </RotateBox>
                <div className="ContentItem">
                    <div className="title">
                       {title} 
                    </div>
                    <div className="content">
                        {overview}
                    </div>

                </div>
            </ContentBox>
        </IoBox>
    )

}

// Movies.propTypes = {
//     id: PropTypes.number.isRequired,
//     coverImg: PropTypes.string.isRequired,
//     title: PropTypes.string.isRequired,
//     genre_Codes: PropTypes.arrayOf(PropTypes.object).isRequired,
//     genre_ids: PropTypes.arrayOf(PropTypes.number).isRequired,
//     vote_average: PropTypes.number.isRequired,
//     vote_count: PropTypes.number.isRequired,
//     degree: PropTypes.number.isRequired,
// }

export default Movies