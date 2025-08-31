import React, {FC} from "react";
import QuestionCard from "./compenents/QuestionCard";

const List1: FC = () => {
  const questionList = [
    {id: 'q1', title: '问卷1', isPublished: true},
    {id: 'q2', title: '问卷2', isPublished: false},
    {id: 'q3', title: '问卷3', isPublished: true},
    {id: 'q4', title: '问卷4', isPublished: false},
  ]
//   function edit(id: string){
//     console.log('编辑问卷', id)
//   }

  return (
    <div className="App">
      <h1>问卷列表</h1>
      <div>
        {
          // questionList.map(question => (
          //   <QuestionCard 
          //     key={question.id}
          //     id={question.id}
          //     title={question.title}
          //     isPublished={question.isPublished}
          //   />
          // )) 
        }
      </div>
    </div>
  );
};

export default List1;