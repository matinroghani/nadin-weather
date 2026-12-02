import sunImage from "../../../assets/images/appPage/weather/Sun.png";
import sunCloudImage from "../../../assets/images/appPage/weather/Sun cloud.png";
import stormImage from "../../../assets/images/appPage/weather/storm.png";
import rainCloudImage from "../../../assets/images/appPage/weather/Rain cloud.png";

export function getWeatherImage(temperature: number): string {
  if (temperature >= 25) return sunImage;
  if (temperature >= 15) return sunCloudImage;
  if (temperature >= 5) return rainCloudImage;

  return stormImage;
}
