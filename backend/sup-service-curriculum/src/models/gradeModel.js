class GradeResponse {
    constructor({ key, class: classCount, totalClass, curriculum }) {
      this.key = key;
      this.class = classCount ?? totalClass; 
      this.curriculum = curriculum;
    }
  }
  
  module.exports = GradeResponse;
  