import React, { useState } from 'react';

// Mock initial reviews data (in a real app, you'd fetch this)
const initialReviews = [
  {
    id: 1,
    author: 'Guest1220',
    text: 'This song has an amazing beat! The production quality is top-notch.',
    avatar: `https://i.pravatar.cc/150?u=alex`
  },
  {
    id: 2,
    author: 'Guest1221',
    text: 'The vocals are so powerful and raw. Really connects with the listener on a deep level.',
    avatar: `https://i.pravatar.cc/150?u=jamie`
  },
];

const Reviews = () => {
  const [reviews, setReviews] = useState(initialReviews);
  const [newReview, setNewReview] = useState('');

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (newReview.trim()) {
      const reviewToAdd = {
        id: reviews.length + 1,
        author: 'CurrentUser', // In a real app, get this from user state
        text: newReview,
        avatar: `https://i.pravatar.cc/150?u=currentUser`
      };
      // Add new reviews to the top of the list
      setReviews([reviewToAdd, ...reviews]);
      setNewReview('');
    }
  };

  return (
    <div className="p-6 h-full text-white overflow-y-auto">
      <h2 className="text-2xl font-bold mb-6">Reviews</h2>

      {/* Form to add a new review */}
      <form onSubmit={handleReviewSubmit} className="mb-8">
        <textarea
          className="w-full p-3 bg-gray-800 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
          rows={3}
          placeholder="Share your thoughts on this track..."
          value={newReview}
          onChange={(e) => setNewReview(e.target.value)}
        />
        <div className="flex justify-end mt-2">
          <button
            type="submit"
            className="px-6 py-2 bg-purple-600 hover:bg-purple-700 rounded-full font-semibold transition-colors disabled:opacity-50"
            disabled={!newReview.trim()}
          >
            Submit
          </button>
        </div>
      </form>

      {/* List of existing reviews */}
      <div className="space-y-6">
        {reviews.map((review) => (
          <div key={review.id} className="flex items-start space-x-4 p-4 bg-gray-900/50 rounded-lg">
            <img src={review.avatar} alt={review.author} className="w-12 h-12 rounded-full" />
            <div>
              <p className="font-bold text-lg">{review.author}</p>
              <p className="text-gray-300">{review.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reviews;
