import { CiBookmark } from "react-icons/ci";
import { FaEye, FaStar, FaShareAlt } from "react-icons/fa";
import { Link } from "react-router";

const NewsCard = ({ data }) => {
  const { title, author, rating, total_view, image_url, details, id } = data;
  return (
    <div className="card bg-base-100 shadow-lg border border-gray-200 rounded-2xl overflow-hidden">
      {/* Author Section */}
      <div className="flex items-center justify-between px-4 py-3 bg-base-200">
        <div className="flex items-center gap-3">
          <img
            src={author?.img}
            alt={author?.name}
            className="w-10 h-10 rounded-full border"
          />
          <div>
            <h2 className="font-semibold text-gray-800">{author?.name}</h2>
            <p className="text-sm text-gray-500">
              {new Date(author?.published_date).toDateString()}
            </p>
          </div>
        </div>
        <div className="">
          <button className="btn btn-ghost btn-sm">
            <CiBookmark size={24} />
          </button>
          <button className="btn btn-ghost btn-sm">
            <FaShareAlt size={21} className="text-gray-600" />
          </button>
        </div>
      </div>

      {/* Thumbnail */}
      <figure className="w-[90%]  mx-auto">
        <img
          src={image_url}
          alt="News Thumbnail"
          className="w-full rounded-2xl"
        />
      </figure>

      {/* Content */}
      <div className="card-body">
        <h2 className="card-title text-lg font-bold text-gray-900">{title}</h2>
        <p className="text-gray-600 text-sm leading-relaxed">
          {details.slice(0, 250)}
        </p>
        <div className="">
          <Link to={`/newDetails/${id}`}>Read more</Link>
        </div>

        {/* Footer Section */}
        <div className="flex items-center justify-between border-t pt-3 mt-4 text-sm text-gray-600">
          <div className="flex items-center gap-1 text-orange-400">
            {[...Array(rating.number)].map((_, i) => (
              <FaStar key={i} />
            ))}
            <span className="ml-1 text-gray-700 font-medium">
              {rating.number}.0
            </span>
          </div>
          <div className="flex items-center gap-1">
            <FaEye />
            <span>{total_view}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
