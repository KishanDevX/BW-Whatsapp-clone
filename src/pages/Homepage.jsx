import React from "react";
import wap_def_dp from "../assets/images/wap-def-dp.jpg";

const chat_tag_Data = [
  { tagname: "All", value: "" },
  {
    tagname: "Unread",
    value: 2,
  },
  {
    tagname: "Favourites",
    value: "",
  },
  {
    tagname: "Groups",
    value: 8,
  },
  {
    tagname: "+",
    value: "",
  },
];

const chat_profiles_Data = [
  {
    profile_pic: wap_def_dp,
    profile_name: "Kishan Kumar",
    last_msg: "hello sir, wanna make a website?",
    last_seen: "yesterday",
  },
  {
    profile_pic: wap_def_dp,
    profile_name: "Anand Sir",
    last_msg: "let's discuss the project tomorrow.",
    last_seen: "10:45 PM",
  },
  {
    profile_pic: wap_def_dp,
    profile_name: "Mohini Verma",
    last_msg: "can you send the design?",
    last_seen: "12:11 PM",
  },
  {
    profile_pic: wap_def_dp,
    profile_name: "Rahul Singh",
    last_msg: "meeting at 5 pm.",
    last_seen: "09:30 AM",
  },
  {
    profile_pic: wap_def_dp,
    profile_name: "Priya Sharma",
    last_msg: "thank you for the help!",
    last_seen: "yesterday",
  },
  {
    profile_pic: wap_def_dp,
    profile_name: "Amit Patel",
    last_msg: "check the latest update.",
    last_seen: "08:10 PM",
  },
  {
    profile_pic: wap_def_dp,
    profile_name: "Sneha Gupta",
    last_msg: "is the website live?",
    last_seen: "06:45 PM",
  },
  {
    profile_pic: wap_def_dp,
    profile_name: "Rohan Mehta",
    last_msg: "I'll call you later.",
    last_seen: "02:20 PM",
  },
  {
    profile_pic: wap_def_dp,
    profile_name: "Neha Kapoor",
    last_msg: "please review the document.",
    last_seen: "11:55 AM",
  },
  {
    profile_pic: wap_def_dp,
    profile_name: "Vikas Yadav",
    last_msg: "good morning!",
    last_seen: "08:02 AM",
  },
  {
    profile_pic: wap_def_dp,
    profile_name: "Pooja Nair",
    last_msg: "the client approved it.",
    last_seen: "yesterday",
  },
  {
    profile_pic: wap_def_dp,
    profile_name: "Aditya Joshi",
    last_msg: "working on the fix.",
    last_seen: "07:12 PM",
  },
  {
    profile_pic: wap_def_dp,
    profile_name: "Simran Kaur",
    last_msg: "looks great!",
    last_seen: "05:40 PM",
  },
  {
    profile_pic: wap_def_dp,
    profile_name: "Arjun Malhotra",
    last_msg: "can we add one more feature?",
    last_seen: "04:15 PM",
  },
  {
    profile_pic: wap_def_dp,
    profile_name: "Karan Shah",
    last_msg: "sending the files now.",
    last_seen: "03:05 PM",
  },
  {
    profile_pic: wap_def_dp,
    profile_name: "Nisha Agarwal",
    last_msg: "let's finalize today.",
    last_seen: "01:44 PM",
  },
  {
    profile_pic: wap_def_dp,
    profile_name: "Deepak Chauhan",
    last_msg: "deployment completed.",
    last_seen: "12:30 PM",
  },
  {
    profile_pic: wap_def_dp,
    profile_name: "Meera Iyer",
    last_msg: "I'll update you soon.",
    last_seen: "11:18 AM",
  },
  {
    profile_pic: wap_def_dp,
    profile_name: "Sahil Khan",
    last_msg: "testing the feature.",
    last_seen: "09:50 AM",
  },
  {
    profile_pic: wap_def_dp,
    profile_name: "Tanvi Desai",
    last_msg: "thanks for the quick reply.",
    last_seen: "08:25 AM",
  },
];

const QrIcon = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke_width="1.5"
      stroke="currentColor"
      className="icon icon-qr"
    >
      <path
        stroke_linecap="round"
        stroke_linejoin="round"
        d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 3.75 9.375v-4.5ZM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 0 1-1.125-1.125v-4.5ZM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 13.5 9.375v-4.5Z"
      />
      <path
        stroke_linecap="round"
        stroke_linejoin="round"
        d="M6.75 6.75h.75v.75h-.75v-.75ZM6.75 16.5h.75v.75h-.75v-.75ZM16.5 6.75h.75v.75h-.75v-.75ZM13.5 13.5h.75v.75h-.75v-.75ZM13.5 19.5h.75v.75h-.75v-.75ZM19.5 13.5h.75v.75h-.75v-.75ZM19.5 19.5h.75v.75h-.75v-.75ZM16.5 16.5h.75v.75h-.75v-.75Z"
      />
    </svg>
  );
};

const ProfileIcon = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke_width="1.5"
      stroke="currentColor"
      className="icon icon-profile"
    >
      <path
        stroke_linecap="round"
        stroke_linejoin="round"
        d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
      />
    </svg>
  );
};

const MoreOptionsIcon = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke_width="1.5"
      stroke="currentColor"
      className="icon icon-moreOpts"
    >
      <path
        stroke_linecap="round"
        stroke_linejoin="round"
        d="M12 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z"
      />
    </svg>
  );
};

const SearchIcon = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke_width="1.5"
      stroke="currentColor"
      className="icon icon-search"
    >
      <path
        stroke_linecap="round"
        stroke_linejoin="round"
        d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
      />
    </svg>
  );
};

const LockIcon = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke_width="1.5"
      stroke="currentColor"
      className="icon icon-lock"
    >
      <path
        stroke_linecap="round"
        stroke_linejoin="round"
        d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z"
      />
    </svg>
  );
};

const ArchievedIcon = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke_width="1.5"
      stroke="currentColor"
      className="icon icon-archieved"
    >
      <path
        stroke_linecap="round"
        stroke_linejoin="round"
        d="m20.25 7.5-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5m8.25 3v6.75m0 0-3-3m3 3 3-3M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z"
      />
    </svg>
  );
};

const ChatProfile_card = ({
  profile_pic,
  profile_name,
  last_msg,
  last_seen,
}) => {
  return (
    <div className="chatProfile-card">
      <div className="profile-dp">
        <img src={profile_pic} alt="person" />
      </div>
      <div className="profile-main-info">
        <div className="profile-name">{profile_name}</div>
        <div className="last-msg">{last_msg}</div>
      </div>
      {/* <div className="last-seen">{last_seen}</div> */}
    </div>
  );
};

const Homepage = () => {
  return (
    <div className="home-page page">
      <header>
        <div className="top-nav">
          <div className="logo">WhatsApp</div>
          <ul className="top-nav-opts">
            <li>
              <QrIcon />
            </li>
            <li>
              <ProfileIcon />
            </li>
            <li>
              <MoreOptionsIcon />
            </li>
          </ul>
        </div>
        <div className="searchBar">
          <div className="txt-icon">
            <SearchIcon />
          </div>
          <input type="text" placeholder="Ask Meta AI or Search" />
        </div>
        <div className="chat-tags">
          {chat_tag_Data.map((tag, idx) => {
            return (
              <div key={`tag${idx}`} className="chat-tag">
                <div className="tag-name">{tag.tagname}</div>
                {tag.value && <div className="tag-value">{tag.value}</div>}
              </div>
            );
          })}
        </div>
      </header>
      <div className="chat-profiles-area">
        <button className="add-chat-btn">
          <span className="material-symbols-outlined">chat_add_on</span>
        </button>
        <div className="chat-opt">
          <div className="opt-icon">
            <LockIcon />
          </div>
          <div className="opt-label">Locked chats</div>
        </div>
        <div className="chat-opt">
          <div className="opt-icon">
            <ArchievedIcon />
          </div>
          <div className="opt-label">Archieved</div>
          <div className="archieved-chats-value">2</div>
        </div>
        {chat_profiles_Data.map((profile, idx) => {
          return (
            <ChatProfile_card
              key={`user${idx}`}
              profile_pic={profile.profile_pic}
              profile_name={profile.profile_name}
              last_msg={profile.last_msg}
              last_seen={profile.last_seen}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Homepage;
