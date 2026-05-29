import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchNotifications } from "../../apiCalls/Notifications";

const NotificationsData = () => {
  let notifications = useSelector((state) => state.notification.notifications);
  let singleUser = useSelector((state) => state.user.singleUser);
  let dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchNotifications());
  }, [dispatch]);

  return (
    <div>
      {notifications
        ?.filter((notification) => notification.userId === singleUser?.id)
        .map((value) => {
          return (
            <p>
              You Applied For The Company {value.company_name} And The Role Is{" "}
              {value.role}{" "}
            </p>
          );
        })}
    </div>
  );
};

export default NotificationsData;
