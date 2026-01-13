import React, { useEffect, useRef } from "react";
import { useState } from "react";

const DragAndDrop = ({ data: intialData }) => {
  const [data, setData] = useState(() => {
    const savedData = localStorage.getItem("drag-item");
    if (savedData) {
      return JSON.parse(savedData);
    } else {
      return intialData;
    }
  });
  useEffect(() => {
    localStorage.setItem("drag-item", JSON.stringify(data));
  }, [data]);
  const mainHeadings = Object.keys(data); // ["Office_Task","Home_Task","Sunday_Task"]

  const dragItem = useRef(); // this will store all the information of item which is dragged
  const dragOverItem = useRef(); // this will store all the information of the destination item

  const handleDragStart = (e, idx, heading, taskObj) => {
    let dragElement = e.target;
    dragElement.style.opacity = 0.5;
    dragItem.current = {
      idx,
      heading,
      taskObj,
    };
  };
  const handleDragEnd = (e) => {
    let dragElement = e.target;
    dragElement.style.opacity = 1;
  };

  const handleDragEnter = (e, idx, heading) => {
    dragOverItem.current = {
      idx,
      heading,
    };
  };

  const handleDrop = () => {
    const sourceData = dragItem.current;
    const destinationData = dragOverItem.current;

    console.log(sourceData, destinationData);

    if (!sourceData || !destinationData) return null;

    setData((pre) => {
      //When the list is same
      if (sourceData.heading == destinationData.heading) {
        const list = [...pre[sourceData.heading]];
        const sourceIdx = sourceData.idx;
        const destinationIdx = destinationData.idx;
        const [removedItem] = list.splice(sourceIdx, 1);
        list.splice(destinationIdx, 0, removedItem);
        return {
          ...pre,
          [sourceData.heading]: list,
        };
      } else {
        //When the list is diffrent
        const sourceList = [...pre[sourceData.heading]];
        const destinationList = [...pre[destinationData.heading]];

        const sourceIdx = sourceData.idx;
        const destinationIdx = destinationData.idx;
        const [removedData] = sourceList.splice(sourceIdx, 1);
        destinationList.splice(destinationIdx ?? 0, 0, removedData);
        return {
          ...pre,
          [sourceData.heading]: sourceList,
          [destinationData.heading]: destinationList,
        };
      }
    });
  };
  return (
    <div style={style?.root}>
      {mainHeadings.map((heading) => {
        return (
          <div style={style?.container}>
            <p style={style?.heading} key={heading}>
              {heading.replace("_", " ")}
            </p>
            <div
              onDragOver={(e) => {
                e.preventDefault();
              }}
              onDragEnter={(e) => {
                if (data[heading].length === 0) {
                  console.log("onDragEnter");
                  handleDragEnter(e, 0, heading);
                }
              }}
              onDrop={handleDrop}
              style={style?.box}
            >
              {data[heading].map((taskObj, idx) => {
                return (
                  <div
                    draggable
                    onDragStart={(e) => {
                      handleDragStart(e, idx, heading, taskObj);
                    }}
                    onDragEnter={(e) => {
                      handleDragEnter(e, idx, heading);
                    }}
                    onDragEnd={(e) => {
                      handleDragEnd(e);
                    }}
                    style={style?.taskContainer}
                    key={taskObj.id}
                  >
                    {taskObj.title}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default DragAndDrop;

const style = {
  root: {
    display: "flex",
    justifyContent: "space-evenly",
    alignItems: "flex-start",
    gap: "24px",
    padding: "40px",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
  },

  container: {
    width: "28%",
    background: "rgba(255, 255, 255, 0.12)",
    backdropFilter: "blur(14px)",
    borderRadius: "18px",
    padding: "18px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.35)",
    border: "1px solid rgba(255,255,255,0.15)",
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },

  heading: {
    fontSize: "1.1rem",
    fontWeight: 700,
    letterSpacing: "0.6px",
    color: "#ffffff",
    textAlign: "center",
    textTransform: "uppercase",
    opacity: 0.9,
  },

  box: {
    minHeight: "120px",
    padding: "10px",
    borderRadius: "14px",
    background:
      "linear-gradient(180deg, rgba(255,255,255,0.15), rgba(255,255,255,0.05))",
    border: "1px dashed rgba(255,255,255,0.35)",
    transition: "all 0.25s ease",
  },

  taskContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: "14px",
    padding: "14px",
    marginBottom: "12px",
    fontSize: "0.95rem",
    fontWeight: 600,
    cursor: "grab",
    userSelect: "none",
    background: "linear-gradient(135deg, #ff8a00, #ff4d00)",
    color: "#ffffff",
    boxShadow:
      "0 10px 20px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.25)",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  },
};
