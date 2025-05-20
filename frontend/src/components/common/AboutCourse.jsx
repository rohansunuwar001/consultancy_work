import TextandTitleWithNoHighlight from "./TextAndTitleWithNoHighlight";

function AboutCourse({ aboutCourse }) {
  return (
    <div>
      <TextandTitleWithNoHighlight
        titleFirst={aboutCourse.titleFirst}
        titleSecond={aboutCourse.titleSecond}
      />
    </div>
  );
}

export default AboutCourse;
