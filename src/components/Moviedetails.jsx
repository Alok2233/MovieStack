import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { asyncloadmovie, removemovie } from "../store/actions/movieActions";
import { Link, Outlet, useLocation, useNavigate, useParams } from "react-router-dom";
import Loading from "./Loading";
import HorizontalCards from "./partials/HorizontalCards";

const Moviedetails = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();
  const { info } = useSelector(state => state.movie);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(asyncloadmovie(id));
    return () => {
      dispatch(removemovie());
    };
  }, [id]);

  return info ? (
    <div
      className="relative w-full min-h-screen px-4 sm:px-6 lg:px-[10%] text-white z-10"
      style={{
        backgroundImage: `url(https://image.tmdb.org/t/p/original/${info.detail.backdrop_path})`,
        backgroundPosition: "top center",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Black Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-[#000000a7] to-black opacity-95 z-0" />

      {/* Content */}
      <div className="relative z-10">
        {/* Navigation */}
        <nav className="w-full h-[8vh] sm:h-[10vh] items-center flex gap-4 sm:gap-6 lg:gap-10 text-lg sm:text-xl py-4">
          <Link
            onClick={() => navigate(-1)}
            className="hover:text-[#8b00008c] ri-arrow-left-line text-2xl sm:text-xl"
          />
          <a target="_blank" href={info.detail.homepage} className="hover:text-[#8b00008c]">
            <i className="ri-external-link-fill text-xl sm:text-lg"></i>
          </a>
          <a
            target="_blank"
            href={`https://www.wikidata.org/wiki/${info.externalid.wikidata_id}`}
            className="hover:text-[#8b00008c]"
          >
            <i className="ri-earth-fill text-xl sm:text-lg"></i>
          </a>
          <a
            href={`https://www.imdb.com/title/${info.externalid.imdb_id}`}
            className="hover:text-[#8b00008c] text-sm sm:text-base"
          >
            imdb
          </a>
        </nav>

        {/* Poster and Details */}
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-12 mb-8 mt-4">
          <div className="flex justify-center lg:justify-start">
            <img
              className="shadow-lg h-[45vh] sm:h-[50vh] lg:h-[60vh] w-[250px] sm:w-[300px] lg:w-[400px] object-cover rounded-lg"
              src={`https://image.tmdb.org/t/p/original/${info.detail.poster_path || info.detail.backdrop_path}`}
              alt="Movie Poster"
            />
          </div>

          <div className="content lg:ml-4 text-center lg:text-left">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              {info.detail.name || info.detail.title || info.detail.original_name || info.detail.original_title}
              <span className="text-zinc-300 text-xl ml-2">
                ({info.detail.release_date?.split("-")[0]})
              </span>
            </h1>

            {/* Rating & Genres */}
            <div className="mt-4 mb-6 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <div className="flex items-center gap-4">
                <span className="bg-yellow-600 w-[6vh] h-[6vh] flex justify-center items-center rounded-full font-semibold">
                  {(info.detail.vote_average * 10).toFixed()}<sup>%</sup>
                </span>
                <h1 className="text-lg sm:text-xl font-semibold">User Score</h1>
              </div>
              <div className="flex flex-col sm:flex-row gap-2 text-sm sm:text-base">
                <h1>{info.detail.release_date}</h1>
                <h1>{info.detail.genres.map((g) => g.name).join(", ")}</h1>
                <h1>{info.detail.runtime} min</h1>
              </div>
            </div>

            {/* Tagline */}
            {info.detail.tagline && (
              <h1 className="italic font-medium text-lg text-zinc-300 mb-4">{info.detail.tagline}</h1>
            )}

            {/* Overview */}
            <div className="mb-6">
              <h2 className="text-xl font-bold mb-2">Overview</h2>
              <p className="text-sm leading-relaxed text-zinc-300">{info.detail.overview}</p>
            </div>

            {/* Translations */}
            <div className="mb-6">
              <h2 className="text-xl font-bold mb-2">Movie Translations</h2>
              <p className="text-sm text-zinc-300">{info.translations.join(", ")}</p>
            </div>

            {/* Trailer Button */}
            <div className="flex justify-center lg:justify-start">
              <Link
                to={`${pathname}/trailer`}
                className="bg-[#8b0000c6] hover:bg-[#8b000085] transition-colors px-5 py-3 rounded-md text-sm sm:text-base inline-flex items-center"
              >
                <i className="ri-play-fill mr-2"></i> Play Trailer
              </Link>
            </div>
          </div>
        </div>

        {/* Platform Availability */}
        <div className="flex flex-col gap-y-6 mt-6">
          {["buy", "rent", "flatrate"].map((key) => (
            info.watchproviders?.[key] && (
              <div key={key} className="flex flex-col sm:flex-row gap-4 sm:gap-10 items-center sm:items-start">
                <h1 className="text-lg font-semibold capitalize min-w-fit">
                  Available on {key}
                </h1>
                <div className="flex flex-wrap gap-3 justify-center sm:justify-start">
                  {info.watchproviders[key].map((w, i) => (
                    <img
                      key={i}
                      title={w.provider_name}
                      className="w-[6vh] h-[6vh] sm:w-[5vh] sm:h-[5vh] rounded-md hover:scale-110 transition-transform"
                      src={`https://image.tmdb.org/t/p/original/${w.logo_path}`}
                      alt={w.provider_name}
                    />
                  ))}
                </div>
              </div>
            )
          ))}
        </div>

        {/* Recommendations */}
        <hr className="border-zinc-600 my-8" />
        <h2 className="text-2xl font-bold">Recommendations & Similar Stuff</h2>
        <div className="mt-4 mb-8">
          <HorizontalCards data={info.recommendations.length > 0 ? info.recommendations : info.similar} />
        </div>
      </div>

      <Outlet />
    </div>
  ) : (
    <Loading />
  );
};

export default Moviedetails;
