import React, { FC } from "react";
import './QuestionCard.css';

type PropsType = {
    id: string;
    title: string;
    isPublished: boolean;
    publishQuestion: (id: string) => void;
    deleteQuestion: (id: string) => void;
};

const QuestionCard: FC<PropsType> = (props) => {

    const {id, title, isPublished, deleteQuestion, publishQuestion} = props;
    function publish(id: string) {
        publishQuestion(id)
        console.log('发布问卷', id)
    }

    function del(id:string){
        deleteQuestion(id)
        console.log('删除问卷', id)
    }

    return (
        <div key={id} className='list-item'>
            <strong>{title}</strong>
            &nbsp;
            {isPublished ? <span>已发布</span> : <span style={{ color: 'red' }}>未发布</span>}
            &nbsp;
            <button onClick={() => publish(id)}>发布</button>
            <button onClick={() => del(id)}>删除</button>
        </div>
    );
};

export default QuestionCard;