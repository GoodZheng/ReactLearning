import React, {useState, useEffect} from "react";
import {produce} from "immer";
import QuestionCard from "./compenents/QuestionCard";

const List2: React.FC = () => { 
    const [questionList, setQuestionList] = useState([
        {
            id: 'q1',
            title: "问卷1",
            isPublished: true
        },
        {
            id: 'q2',
            title: "问卷2",
            isPublished: false

        }
    ]);

    useEffect(() => { 
        console.log(questionList)
    }, [questionList])

    function addItem() {
        setQuestionList(produce(draft => {
            draft.push({
                id: 'q3',
                title: "问卷3.1",
                isPublished: true
            })
        }))
    }

    function deleteItem(id: string) {
        // setQuestionList(questionList.filter(item => item.id !== id))
        // 改为使用 immer
        setQuestionList(produce(draft => {
            const index = draft.findIndex(item => item.id === id)
            draft.splice(index, 1)}))
    }

    function publishItem(id: string) {
        // setQuestionList(questionList.map(item => item.id === id ? {...item, isPublished: true} : item))
        // 改为使用 immer
        setQuestionList(produce(draft => {
            const index = draft.findIndex(item => item.id === id)
            draft[index].isPublished = true
        }))

    }

    return (
        <div>
            <h1>问卷列表</h1>
            {questionList.map(item => (
                <div key={item.id}>
                    <QuestionCard key={item.id} id={item.id} title={item.title} isPublished={item.isPublished} deleteQuestion={deleteItem} publishQuestion={publishItem}/>
                </div>
            ))}
            <button onClick={addItem}>添加问卷</button>
        </div>
    );
};

export default List2;