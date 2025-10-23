import { Star, Eye, Share2, Bookmark } from "lucide-react";
import { Link } from "react-router";

export default function NewsCard({ news }) {
  const {
    id,
    title,
    author,
    thumbnail_url,
    details,
    rating,
    total_view,
    tags,
  } = news;

  const formattedDate = new Date(author.published_date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="bg-white shadow-md rounded-2xl overflow-hidden border border-gray-100 p-4 transition hover:shadow-lg mt-5">
      {/* Author Info */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <img
            src={author.img}
            alt={author.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h3 className="text-gray-800 font-semibold">{author.name}</h3>
            <p className="text-gray-500 text-sm">{formattedDate}</p>
          </div>
        </div>

        <div className="flex items-center space-x-2 text-gray-500">
          <Bookmark size={18} className="cursor-pointer hover:text-gray-700" />
          <Share2 size={18} className="cursor-pointer hover:text-gray-700" />
        </div>
      </div>

      {/* Title */}
      <h2 className="text-lg font-bold text-gray-900 mb-3 leading-snug">
        {title}
      </h2>

      {/* Image */}
      <img
        src={thumbnail_url}
        alt="News Thumbnail"
        className="w-full h-56 object-cover rounded-xl mb-4"
      />

      {/* Details */}
      <p className="text-gray-600 text-sm leading-relaxed">
        {details.length > 180 ? details.slice(0, 180) + "..." : details}
        <Link to={`/news-details/${id}`} className="text-orange-600 font-medium cursor-pointer"> Read More</Link>
      </p>

      {/* Tags */}
      <div className="mt-3 flex flex-wrap gap-2">
        {tags.map((tag, i) => (
          <span
            key={i}
            className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-md"
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* Footer: Rating + Views */}
      <div className="flex items-center justify-between border-t mt-4 pt-3 text-sm text-gray-600">
        <div className="flex items-center space-x-1 text-orange-500">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={16}
              fill={i < rating.number ? "currentColor" : "none"}
              stroke="currentColor"
            />
          ))}
          <span className="ml-1 text-gray-700 font-medium">{rating.number.toFixed(1)}</span>
        </div>

        <div className="flex items-center space-x-1">
          <Eye size={16} />
          <span>{total_view}</span>
        </div>
      </div>
    </div>
  );
}
