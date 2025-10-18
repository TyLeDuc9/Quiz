import { Quiz } from "./components/Quiz";


function App() {
  return (
    <div className=" min-h-screen flex flex-col items-center justify-center bg-white">
      <div className=" shadow-sm w-[50%] rounded-xl p-6">
        <h1 className="text-green-500 text-2xl font-semibold text-center uppercase mb-6">
          ⚽ Đố vui cùng Quiz ⚽
        </h1>
        <Quiz />

      </div>
    </div>
  );
}

export default App;
