import { useState } from "react";
import TimeAgo from "src/components/TimeAgo";
import {
  useGetQnaQuery,
  useAskQuestionMutation,
  useAnswerQuestionMutation,
  useDeleteQuestionMutation,
  useDeleteAnswerMutation,
} from "src/app/services/qnaApiSlice";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Button from "src/components/ui/Button/Button";
import Dropdown from "src/components/ui/Dropdown/Dropdown";
import TextArea from "src/components/ui/TextArea/TextArea";
import styles from "./QnA.module.css";

// Three-dots menu with a single Delete item. The item carries the id in its
// value attribute, which the delete handlers read.
const DeleteMenu = ({ id, onDelete, className }) => (
  <Dropdown
    align="end"
    className={className}
    renderToggle={(toggleProps) => (
      <button {...toggleProps} className={styles.menuToggle} aria-label="Actions">
        <i className="fa-solid fa-ellipsis-vertical" aria-hidden="true"></i>
      </button>
    )}
  >
    <Dropdown.Item value={id} onClick={onDelete}>
      Delete
    </Dropdown.Item>
  </Dropdown>
);

const QnA = (props) => {
  const id = props.Id;
  const [questionText, setQuestionText] = useState("");
  const [answerTexts, setAnswerTexts] = useState({});
  const { data: allQuestions, isLoading: allQuestionsLoading } =
    useGetQnaQuery(id);
  const [askQuestion] = useAskQuestionMutation();
  const [answerQuestion] = useAnswerQuestionMutation();
  const [deleteQuestionn] = useDeleteQuestionMutation();
  const [deleteAnswerr] = useDeleteAnswerMutation();
  const { username, role, accessToken } = useSelector((state) => state.auth);
  const [invalidQuestion, setInvalidQuestion] = useState(false);
  const [invalidAnswer, setInvalidAnswer] = useState(false);
  const navigate = useNavigate();

  const [showAnswerInputs, setShowAnswerInputs] = useState({});
  const toggleAnswerInput = (commentId) => {
    setShowAnswerInputs((prevShowAnswerInputs) => ({
      ...prevShowAnswerInputs,
      [commentId]: !prevShowAnswerInputs[commentId],
    }));
  };

  const handleAnswerTextChange = (commentId, text) => {
    setAnswerTexts((prevTexts) => ({
      ...prevTexts,
      [commentId]: text,
    }));
  };

  const hideAllAnswerInputs = () => {
    setShowAnswerInputs((prevShowAnswerInputs) =>
      Object.keys(prevShowAnswerInputs).reduce((acc, key) => {
        acc[key] = false;
        return acc;
      }, {})
    );
  };

  const handleAnswer = async (questionId) => {
    const answerBody = {
      questionId: questionId,
      authorUsername: username,
      text: answerTexts[questionId],
    };
    isUserLoggedIn();
    if (answerBody.text.length < 5 || answerBody.text.length > 300) {
      setInvalidAnswer(true);
      return;
    }
    try {
      await answerQuestion({ answerBody, accessToken: accessToken });
      setAnswerTexts("");
      hideAllAnswerInputs();
    } catch (error) {
      console.error("Error creating answer:", error);
    }
  };

  const handleQuestion = async () => {
    const questionBody = {
      robotId: id,
      authorUsername: username,
      text: questionText,
    };
    isUserLoggedIn();
    if (questionBody.text.length < 5 || questionBody.text.length > 300) {
      setInvalidQuestion(true);
      return;
    } else {
      setInvalidQuestion(false);
      try {
        await askQuestion({ questionBody, accessToken: accessToken });
        setQuestionText("");
        hideAllAnswerInputs();
      } catch (error) {
        console.error("Error creating question:", error);
      }
    }
  };
  const isUserLoggedIn = () => {
    if(username === null) {
      navigate("/login");
    }
  }

  function deleteQuestion(event) {
    const id = event.target.getAttribute("value");
    deleteQuestionn({ id, accessToken });
  }
  function deleteAnswer(event) {
    const id = event.target.getAttribute("value");
    deleteAnswerr({ id, accessToken });
  }

  return (
    <div className={styles.qna}>
      <h5 className={styles.heading}>Questions & answers</h5>
      <TextArea
        invalid={invalidQuestion}
        aria-label="Your question"
        aria-describedby={invalidQuestion ? "questionError" : undefined}
        value={questionText}
        placeholder="Enter Your question here"
        onChange={(event) => setQuestionText(event.target.value)}
        onFocus={isUserLoggedIn}
      />
      {invalidQuestion && (
        <div id="questionError" className={styles.error}>
          Question must contain 5-300 characters.
        </div>
      )}
      <Button size="sm" className={styles.askButton} onClick={handleQuestion}>
        Ask Question
      </Button>
      {allQuestionsLoading ? (
        <>Loading...</>
      ) : (
        <>
          {allQuestions.map((comment) => (
            <div className={styles.question} key={comment.id}>
              <h6 className={styles.text}>
                <span className={styles.marker}>Q:</span>
                <span className={styles.body}>{comment.text}</span>
              </h6>
              {username &&
                (role === "ADMIN" || username === comment.author.username) && (
                  <DeleteMenu id={comment.id} onDelete={deleteQuestion} className={styles.menu} />
                )}
              {comment.answers.length > 0 && (
                <div>
                  {comment.answers.map((answer) => (
                    <div className={styles.answer} key={answer.id}>
                      <h6 className={styles.text}>
                        <span className={styles.marker}>A:</span>
                        <span className={styles.body}>{answer.text}</span>
                      </h6>
                      {username &&
                        (role === "ADMIN" ||
                          username === comment.author.username) && (
                          <DeleteMenu id={answer.id} onDelete={deleteAnswer} className={styles.menu} />
                        )}
                      <p className={styles.byline}>
                        By <strong>{answer.author.username}</strong> ·
                        <TimeAgo createTime={answer.createTime} />
                      </p>
                    </div>
                  ))}
                </div>
              )}
              <Button
                variant="ghost"
                className={styles.replyButton}
                aria-expanded={Boolean(showAnswerInputs[comment.id])}
                onClick={() => toggleAnswerInput(comment.id)}
              >
                Reply
              </Button>
              {showAnswerInputs[comment.id] && (
                <div>
                  <TextArea
                    invalid={invalidAnswer}
                    aria-label="Your answer"
                    aria-describedby={invalidAnswer ? `answerError-${comment.id}` : undefined}
                    value={answerTexts[comment.id] || ""}
                    onChange={(event) =>
                      handleAnswerTextChange(comment.id, event.target.value)
                    }
                    onFocus={isUserLoggedIn}
                  />
                  {invalidAnswer && (
                    <div id={`answerError-${comment.id}`} className={styles.error}>
                      Asnwer must contain 5-300 characters.
                    </div>
                  )}
                  <Button
                    variant="outline-dark"
                    size="sm"
                    className={styles.answerButton}
                    onClick={() => handleAnswer(comment.id)}
                  >
                    Answer
                  </Button>
                </div>
              )}
            </div>
          ))}
        </>
      )}
    </div>
  );
};

export default QnA;
