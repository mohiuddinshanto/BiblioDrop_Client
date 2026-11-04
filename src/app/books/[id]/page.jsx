import BookDetailsContent from '@/components/Books/BookDetailsContent';
import { getBooksById } from '@/lib/api/books';
import React from 'react';
import { reviewsByBookId } from '@/lib/api/reviews';
import { notFound } from 'next/navigation';

const BookDetailPage = async ({ params }) => {
    const { id } = await params;
    const rawBook = await getBooksById(id);

    if (!rawBook) {
        notFound();
    }

    const activeBook = rawBook.data || rawBook.result || rawBook;
    const book = {
        ...activeBook,
        status: typeof activeBook.status === "object"
            ? (activeBook.status?.status ?? "Available")
            : (activeBook.status ?? "Available")
    };

    //  Reviews আলাদাভাবে fetch 
    let reviewsData = [];
    try {
        const reviewJson = await reviewsByBookId(activeBook._id || id);
        reviewsData = reviewJson || [];
    } catch {
        reviewsData = [];
    }

    return (
        <main className="min-h-screen w-full bg-white dark:bg-slate-950">
            <BookDetailsContent 
                book={book} 
                reviewsData={reviewsData}
            />
        </main>
    );
};

export default BookDetailPage;
