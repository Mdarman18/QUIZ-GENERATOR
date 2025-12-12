import { useEffect, useState } from "react";
import "./App.css";
import quiz from "./quiz.jpg";
import { FaHeart } from "react-icons/fa";
import { MdSkipNext, MdSkipPrevious } from "react-icons/md";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

function App() {
  const [options, setOptions] = useState([]);
  useEffect(() => {
    fetch("https://the-trivia-api.com/v2/questions")
      .then((res) => res.json())
      .then((data) => setOptions(data));
  }, []);
  console.log(options);
  return (
    <>
      <h1 className="pl-[1000px] pt-[10px] font-semibold text-[0.5rem]">
        Web Dev by
        <a
          href="https://www.instagram.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500  hover:underline animate-pulse cursor-pointer "
        >
          @Only_Arman18
        </a>
        <FaHeart className="inline text-red-900 ml-[2px] text-[0.8rem] cursor-pointer animate-pulse " />
      </h1>

      <div className="flex  gap-[10px] justify-center items-center mt-[5px]">
        <h1 className="text-[2.78rem] text-gray-800">Simple_Quiz App</h1>
        <img
          className="h-[75px]  object-fit rounded-[50%] "
          src={quiz}
          alt=""
        />
      </div>
      <div className=" flex flex-row flex-wrap  items-center mt-[20px] pl-[10px] bg-slate-400 h-[450px]   w-[450px] rounded-[10px]  m-auto rounded-[15px] shadow-[0_4px_8px_0_rgba(0,0,0,0.2)] hover:shadow-[0_8px_16px_0_rgba(0,0,0,0.2)]">
        <h2 className=" w-full text-center text-[1.43rem]   ">
          Question:- {options[0]?.question?.text}
        </h2>
        <div className="flex items-center flex-col ml-[60px]  gap-[20px] mt-[2px]">
          {options[0] &&
            [...options[0].incorrectAnswers, options[0].correctAnswer]
              .sort()
              .map((opt, i) => (
                <div
                  key={i}
                  className="h-[40px] text-[1.23rem] w-[300px] px-[20px] bg-violet-200 rounded-[20px] cursor-pointer  text-center cursor-pointer pt-[4px]"
                >
                  {opt}
                </div>
              ))}
        </div>
        <div className=" flex mt-[5px] ml-[20px] gap-[60px] text-[1.43rem]">
          <button className="h-[40px] min-w-[80px] bg-green-500 rounded-[20px] cursor-pointer hover:bg-green-700 text-[1.2rem]">
            Next
            <MdSkipNext className="inline text-[1.43rem] mb-[3px]" />
          </button>
          <button className="h-[40px] w-[80px] bg-red-400 rounded-[20px] cursor-pointer hover:bg-red-700 text-[1.2rem]">
            <MdSkipPrevious className="inline text-[1.43rem] mb-[3px]" />
            Prev
          </button>
          <button className="h-[40px] w-[120px] bg-green-500 rounded-[20px] cursor-pointer hover:bg-green-700 text-[1.3rem]">
            Submit
            <FaArrowUpRightFromSquare className="inline text-[1.1rem] mb-[4px] pl-[5px]" />
          </button>
        </div>

        <div className="icons"></div>
      </div>
    </>
  );
}

export default App;
