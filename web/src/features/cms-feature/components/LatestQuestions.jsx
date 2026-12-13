import { useLatestQuestionsQuery } from "src/app/services/qnaApiSlice";
import Loading from "src/components/Loading/Loading";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import TimeAgo from "src/components/TimeAgo/TimeAgo";
import Error from "src/components/Error/Error";
import Card from "src/components/Card/Card";
import styles from "./LatestQuestions.module.css";

const LatestQuestions = () => {
  const { accessToken } = useSelector((state) => state.auth);
  const { data, isLoading, isError } = useLatestQuestionsQuery(accessToken);
  const navigate = useNavigate();
  const details = (robotId) => {
    navigate("/robots/" + robotId);
  };

  if (isError) {
    return <Error />;
  }

  return (
    <div>
      {isLoading ? (
        <Loading />
      ) : (
        <div>
          {data.map((question) => (
            <Card key={question.id} className={styles.question}>
              <p>
                {`${question.author.username} asked question about `}
                <a
                  onClick={(e) => {
                    e.preventDefault();
                    details(question.robot.id);
                  }}
                  href={`/robots/${question.robot.id}`}
                >
                  {question.robot.model}
                </a>
                <TimeAgo createTime={question.createTime} />
              </p>
              <p>
                {question.answers.length > 0
                  ? `This question has answers from: ${question.answers
                      .map((answer) => answer.author.username)
                      .join(", ")}`
                  : "No one has answered this question yet."}
              </p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
export default LatestQuestions;
