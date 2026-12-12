class Utils {
  formatFR(date: Date) {
    return new Date(date).toLocaleDateString("fr");
  }
  
}

const utils = new Utils();

export default utils;
