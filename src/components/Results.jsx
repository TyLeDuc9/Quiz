import React from 'react';

export const Results = ({ score, total, restartQuiz, rewatchQuiz }) => {
    return (
        <div className='mx-auto flex flex-col items-center justify-center text-center gap-4'>
            <h2 className='text-2xl font-semibold text-green-600'>🎉 Kết quả 🎉</h2>
            <p className='text-lg text-gray-700'>Bạn trả lời đúng {score}/{total}</p>
            <div className='flex gap-4 my-2'>
                <button
                    onClick={rewatchQuiz}
                    className='bg-green-400 cursor-pointer hover:bg-green-500 text-white px-4 py-2 rounded-lg'
                >
                    Xem lại
                </button>
                <button
                    onClick={restartQuiz}
                    className='bg-green-400 cursor-pointer hover:bg-green-500 text-white px-4 py-2 rounded-lg'
                >
                    Làm lại
                </button>
            </div>
        </div>
    );
};
