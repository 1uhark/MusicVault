import React, { useState } from 'react';

const Reviews = () => {
  // The reviews state now starts as an empty array.
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState('');

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (newReview.trim()) {
      const reviewToAdd = {
        // Use a more reliable unique ID for new items
        id: Date.now(),
        author: 'CurrentUser', // In a real app, this would come from user authentication
        text: newReview,
        // Replaced the generated avatar with a standard default profile picture
        avatar: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png'
      };
      // Add the new review to the top of the list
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

      {/* List of reviews, with a message for when it's empty */}
      <div className="space-y-6">
        {reviews.length > 0 ? (
          reviews.map((review) => (
            <div key={review.id} className="flex items-start space-x-4 p-4 bg-gray-900/50 rounded-lg">
              <img src={review.avatar} alt={review.author} className="w-12 h-12 rounded-full" />
              <div>
                <p className="font-bold text-lg">{review.author}</p>
                <p className="text-gray-300">{review.text}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center text-gray-500 py-10">
            <p>No reviews yet.</p>
            <p>Be the first to share your thoughts!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Reviews;

