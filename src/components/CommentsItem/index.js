import "./index.css"
import {formatDistanceToNow} from 'date-fns'

const CommentsItem=props=>{
    const{commentDetails,toggleLike,deleteComment}=props
      const {id,name,comment,isLiked,date,bgClassName} = commentDetails
        const likeImageUrl = isLiked
    ? 'https://assets.ccbp.in/frontend/react-js/comments-app/liked-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/comments-app/like-img.png'
        const onClickLike = () => {
             toggleLike(id)
         }
         const onClickDelete = () => {
    deleteComment(id)
  }

    return(
        <li className="comment-items">
            <div className="comment-header">
                <div className={`initial-container ${bgClassName}`}>
                    {name[0].toUpperCase()}
                </div>

                <div>
                    <div className="name-time-container">
                        <p className="name">{name}</p>
                      <p className="time">{formatDistanceToNow(new Date(date))} ago</p>
                    </div>
                    <p className="comment">{comment}</p>
                </div>
            </div>

            <div className="bottom-container">
                <button type="button" className="like-button" onClick={onClickLike}>
                    <img src={likeImageUrl} alt="like" className="like-img" /> 
                    <span className={isLiked ? 'liked' : ''}> Like</span>
                </button>
                <button type="button" data-testid="delete" className="delete-button" onClick={onClickDelete}>
                    <img src="https://assets.ccbp.in/frontend/react-js/comments-app/delete-img.png" alt="delete" className="delete-img"/>
        </button>
            </div>
        </li>
    )
}

export default CommentsItem;