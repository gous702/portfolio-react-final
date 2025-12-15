import { useDispatch, useSelector } from "react-redux";
import { increment, decrement, reset } from "../redux/counterSlice";

function Redux() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div className="container text-center">
      <h2 className="mb-4">Redux Counter</h2>
      <h1>{count}</h1>

      <div className="mt-3">
        <button
          className="btn btn-success me-2"
          onClick={() => dispatch(increment())}
        >
          +
        </button>

        <button
          className="btn btn-danger me-2"
          onClick={() => dispatch(decrement())}
        >
          -
        </button>

        <button
          className="btn btn-secondary"
          onClick={() => dispatch(reset())}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default Redux;
