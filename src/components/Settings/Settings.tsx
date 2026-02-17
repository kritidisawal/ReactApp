import { useSelector, useDispatch } from "react-redux";
import { toggleTheme } from "../../store/themeSlice";
import type { RootState, AppDispatch } from "../../store/store";

const Settings: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const theme = useSelector((state: RootState) => state.theme.current);

  return (
    <div>
      <p>Current theme: {theme}</p>
      <button onClick={() => dispatch(toggleTheme())}>Toggle Theme</button>
    </div>
  );
};
export default Settings;
