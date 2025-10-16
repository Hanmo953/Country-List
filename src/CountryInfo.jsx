import styles from "./CountryInfo.module.css";

function CountryInfo(props) {
    const { data, largestCountry } = props;
console.log(largestCountry);
    const ratio = data.area / largestCountry.area;
    const widthValue = (ratio * 100) + "%";
    console.log(data);
const styleValue = {width : widthValue};
console.log(widthValue)
console.log(styleValue)


return (
<div>
<div className={styles.header}>
    <span className={styles.name}>{data.name.common}</span>
    <p>{data.area} km²</p>
</div>
<div className={styles.taskBar}>
    <div className={styles.bar} style={styleValue}></div>
</div>
</div>
);
}
export default CountryInfo;