import React, { useState } from "react";
import "./Sidebar.css";
import { assets } from "../../assets/assets";
const SideBar = () => {
  const [sideBarExtend, setSideBarExtend] = useState(false);
  return (
    <div className="sidebar">
      <div className="top">
        <img
          onClick={()=>setSideBarExtend((prev) => !prev)}
          className="menu"
          src={assets.menu_icon}
          alt=""
        />
        <div className="new-chat">
          <img src={assets.plus_icon} alt="" />
          {sideBarExtend ? <p>New Chat</p> : null}
        </div>
        {sideBarExtend ? (
          <div className="recent">
            <p className="recent-title"> Recent</p>
            <div className="recent-entry">
              <img src={assets.message_icon} alt="" />
              <p>What is react ...</p>
            </div>
          </div>
        ) : null}
      </div>
      <div className="bottom">
        <div className="bottom-entry recent-entry">
          <img src={assets.question_icon} alt="" />
          {sideBarExtend ? <p>Help</p> : null}
        </div>
        <div className="bottom-entry recent-entry">
          <img src={assets.history_icon} alt="" />
          {sideBarExtend ? <p>Activity</p> : null}
        </div>
        <div className="bottom-entry recent-entry">
          <img src={assets.setting_icon} alt="" />
          {sideBarExtend ? <p>Settings</p> : null}
        </div>
      </div>
    </div>
  );
};

export default SideBar;
