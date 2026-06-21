import {Component} from "react";
import {v4 as uuidv4} from 'uuid'

import CommentsItem from '../CommentsItem'
import './index.css'
const initialContainerBackgroundClassNames = [
  'amber',
  'blue',
  'orange',
  'emerald',
  'teal',
  'red',
  'light-blue',
]
class Comments extends Component{
      state = {
    name: '',
    comment: '',
    commentsList: [],
  }
  onChangeName=(e)=>{
    this.setState({
        name:e.target.value
    })
  }
  onChangeComment=e=>{
    this.setState({
        comment:e.target.value
    })
 }
  addComment=(e)=>{
  e.preventDefault()
  const {name,comment}=this.state
    if (name.trim() === '' || comment.trim() === '') {
      return
    }

    const bgClassName =
      initialContainerBackgroundClassNames[
        Math.floor(
          Math.random() * initialContainerBackgroundClassNames.length,
        )
      ]

      const newComment={
        id:uuidv4(),
        name,
        comment,
        isLiked:false,
        date: new Date(),
        bgClassName,
      }
      this.setState(prevState=>({
        commentsList:[...prevState.commentsList,newComment],name:'',comment:''
      }))

}

toggleLike=(id)=>{
this.setState(prevState=>({
    commentsList:prevState.commentsList.map(eachComment=>
        eachComment.id===id ? {...eachComment,isLiked:!eachComment.isLiked}:eachComment,
    )

}))
}
 
deleteComment=id=>{
    this.setState(prevState=>({
        commentsList:prevState.commentsList.filter(eachComment=>
            eachComment.id !==id
        )
    }))
}


  render(){
    const {name,comment,commentsList}=this.state
    return(
        <div className="app-container">
            <div className="comments-container">
                <h1 className="heading">Comments</h1>
                <div className="top-section">
                    <form className="form-container" onSubmit={this.addComment}>
                        <p className="description">
                             Share your feedback about our product
                        </p>
                        <input type="text" placeholder="Your Name" value={name} onChange={this.onChangeName} className="input"/>
                        <textarea rows="6" placeholder="Your Comment" value={comment} onChange={this.onChangeComment} className="textarea"/>
                        <button type="submit" className="add-button">Add Comment</button>
                    </form>
                     <img src="https://assets.ccbp.in/frontend/react-js/comments-app/comments-img.png" alt="comments" className="comments-image"/>
                </div>
                 <hr/>
                <div className="count-container">
            <p>
              <span className="count">{commentsList.length}</span> Comments
            </p>
          </div>
                    <ul className="comments-list">
                        {commentsList.map(eachComment=>(
                            <CommentsItem key={eachComment.id} commentDetails={eachComment} toggleLike={this.toggleLike} deleteComment={this.deleteComment}/>
                        ))}

                    </ul>
                 
            </div>
        </div>

    )
  }
}

export default Comments