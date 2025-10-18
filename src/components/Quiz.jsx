import React, { useEffect, useState } from 'react';
import { Results } from './Results';

const quizData = [
    { question: "Một đội bóng đá có bao nhiêu cầu thủ trên sân?", options: ["9", "10", "11", "12"], answer: "11" },
    { question: "Vật dụng chính dùng để chơi bóng đá là gì?", options: ["Gậy", "Bóng", "Vợt", "Gậy hockey"], answer: "Bóng" },
    { question: "Cầu thủ có nhiệm vụ bảo vệ khung thành gọi là gì?", options: ["Hậu vệ", "Tiền vệ", "Thủ môn", "Tiền đạo"], answer: "Thủ môn" },
    { question: "Đội tuyển quốc gia nào vô địch World Cup 2022?", options: ["Brazil", "Pháp", "Argentina", "Đức"], answer: "Argentina" },
    { question: "Trọng tài rút thẻ màu gì cho lỗi nghiêm trọng?", options: ["Vàng", "Đỏ", "Xanh", "Trắng"], answer: "Đỏ" },
    { question: "Giải đấu bóng đá lớn nhất thế giới dành cho các đội tuyển quốc gia là gì?", options: ["UEFA Champions League", "Premier League", "World Cup", "Europa League"], answer: "World Cup" },
    { question: "Ai được mệnh danh là 'Vua bóng đá'?", options: ["Messi", "Pele", "Ronaldo", "Maradona"], answer: "Pele" },
    { question: "Bộ phận nào của cơ thể cầu thủ (trừ thủ môn) không được chạm bóng?", options: ["Đầu", "Ngực", "Tay", "Chân"], answer: "Tay" },
    { question: "Một trận bóng đá tiêu chuẩn (không tính hiệp phụ) kéo dài bao lâu?", options: ["80 phút", "90 phút", "100 phút", "120 phút"], answer: "90 phút" },
    { question: "Câu lạc bộ bóng đá Anh nào có biệt danh 'Quỷ đỏ'?", options: ["Liverpool", "Chelsea", "Manchester United", "Arsenal"], answer: "Manchester United" }
];

export const Quiz = () => {
    const [optionSelected, setOptionSelected] = useState('');
    const [userAnswers, setUserAnswers] = useState(Array(quizData.length).fill(undefined));
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [isQuizEnded, setIsQuizEnded] = useState(false);
    const [score, setScore] = useState(0);
    const [isReviewing, setIsReviewing] = useState(false); // 🟢 Thêm trạng thái xem lại

    const handleSelectedOption = (option, index) => {
        setOptionSelected(option);
        const newUserAnswers = [...userAnswers];
        newUserAnswers[currentQuestion] = index;
        setUserAnswers(newUserAnswers);
    };

    const goNext = () => {
        if (currentQuestion === quizData.length - 1) {
            // ✅ Tính điểm khi hoàn thành
            let newScore = 0;
            userAnswers.forEach((ansIndex, i) => {
                if (quizData[i].options[ansIndex] === quizData[i].answer) newScore++;
            });
            setScore(newScore);
            setIsQuizEnded(true);
        } else {
            setCurrentQuestion(prev => prev + 1);
        }
    };

    const goBack = () => {
        if (currentQuestion > 0) setCurrentQuestion(prev => prev - 1);
    };

    const restartQuiz = () => {
        setCurrentQuestion(0);
        setIsQuizEnded(false);
        setOptionSelected('');
        setScore(0);
        setUserAnswers(Array(quizData.length).fill(undefined));
        setIsReviewing(false);
    };

    // Khi chuyển câu hỏi, cập nhật optionSelected
    useEffect(() => {
        const answerIndex = userAnswers[currentQuestion];
        if (answerIndex !== undefined) {
            const selectedOption = quizData[currentQuestion].options[answerIndex];
            setOptionSelected(selectedOption);
        } else {
            setOptionSelected('');
        }
    }, [currentQuestion, userAnswers]);

    // ✅ Nếu đã hoàn thành, chuyển sang trang kết quả
    if (isQuizEnded) {
        return (
            <Results
                score={score}
                total={quizData.length}
                restartQuiz={restartQuiz}
                rewatchQuiz={() => {
                    setIsReviewing(true);
                    setIsQuizEnded(false);
                    setCurrentQuestion(0);
                }}
            />
        );
    }

    // ✅ Nếu đang xem lại
    if (isReviewing) {
        const userAnswerIndex = userAnswers[currentQuestion];
        const userAnswer = quizData[currentQuestion].options[userAnswerIndex];
        const correctAnswer = quizData[currentQuestion].answer;

        return (
            <div className="text-center">
                <h2 className="text-xl font-semibold mb-4 text-green-600">
                    🔍 Xem lại câu {currentQuestion + 1}/{quizData.length}
                </h2>
                <p className="text-lg mb-3">{quizData[currentQuestion].question}</p>
                <div className="flex flex-col gap-3">
                    {quizData[currentQuestion].options.map((option, index) => (
                        <div
                            key={index}
                            className={`py-2 px-3 rounded-lg border 
                            ${option === correctAnswer ? "border-green-500 bg-green-100" : ""}
                            ${option === userAnswer && option !== correctAnswer ? "border-red-500 bg-red-100" : ""}
                            `}
                        >
                            {option}
                        </div>
                    ))}
                </div>
                <div className="flex justify-between mt-6">
                    <button
                        onClick={goBack}
                        disabled={currentQuestion === 0}
                        className={`px-4 py-2 rounded-sm text-white 
                            ${currentQuestion === 0
                                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                                : "bg-green-400 hover:bg-green-500"}`}
                    >
                        Quay lại
                    </button>
                    <button
                        onClick={() => {
                            if (currentQuestion === quizData.length - 1) {
                                setIsReviewing(false);
                                setIsQuizEnded(true);
                            } else {
                                setCurrentQuestion(prev => prev + 1);
                            }
                        }}
                        className="px-4 py-2 bg-green-400 hover:bg-green-500 text-white rounded-sm"
                    >
                        {currentQuestion === quizData.length - 1 ? "Kết thúc xem lại" : "Tiếp"}
                    </button>
                </div>
            </div>
        );
    }

    // ✅ Giao diện làm bài
    return (
        <div>
            <div className='text-lg font-semibold text-gray-800 mb-4 flex'>
                <h2 className='mr-1'>Câu {currentQuestion + 1}:</h2>
                <p>{quizData[currentQuestion].question}</p>
            </div>

            <div className="flex flex-col gap-3">
                {quizData[currentQuestion].options.map((option, index) => (
                    <button
                        onClick={() => handleSelectedOption(option, index)}
                        key={index}
                        className={`${optionSelected === option ? "bg-green-500 text-white" : ""} 
                        w-full py-2 rounded-xl border border-green-400 text-green-700 font-medium 
                        transition duration-200 cursor-pointer`}
                        disabled={!!optionSelected && optionSelected !== option}
                    >
                        {option}
                    </button>
                ))}

                {optionSelected && (
                    optionSelected === quizData[currentQuestion].answer
                        ? <p className='text-green-500'>Câu trả lời của bạn chính xác ✅</p>
                        : <p className='text-red-500'>Câu trả lời của bạn chưa chính xác ❌</p>
                )}
            </div>

            <div className="flex justify-between my-6">
                <button
                    onClick={goBack}
                    disabled={currentQuestion === 0}
                    className={`px-4 py-2 rounded-sm text-white cursor-pointer 
                        ${currentQuestion === 0
                            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                            : "bg-green-400 hover:bg-green-500"}`}
                >
                    Quay lại
                </button>

                <button
                    onClick={goNext}
                    disabled={!optionSelected}
                    className={`px-4 py-2 rounded-sm text-white cursor-pointer 
                        ${!optionSelected
                            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                            : "bg-green-400 hover:bg-green-500"}`}
                >
                    {currentQuestion === quizData.length - 1 ? "Hoàn thành" : "Kế tiếp"}
                </button>
            </div>
        </div>
    );
};
