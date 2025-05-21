import Image from "next/image";
import React, { useState, useEffect } from "react";

const SuccessStory1 = ({ story }) => {
  const [selectedStory, setSelectedStory] = useState(null);

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (selectedStory) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [selectedStory]);

  return <div>Hello</div>;
};

export default SuccessStory1;
