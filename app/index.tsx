import { useNetInfo } from "@react-native-community/netinfo";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
    const [ping, setPing] = useState<number | null>(null);
    const [downloadSpeed, setDownloadSpeed] = useState<number | null>(null);

    const { type, details } = useNetInfo();

    const signalStrength =
        type === "wifi" && details && "strength" in details
            ? details.strength
            : null;
    useEffect(() => {
        const testConnection = async () => {
            try {
                const pingStart = Date.now();
                const pingResponse = await fetch(
                    "https://www.google.com/favicon.ico",
                    {
                        method: "HEAD",
                        cache: "no-store",
                    }
                );
                const pingTime = Date.now() - pingStart;

                if (pingResponse.ok) {
                    setPing(pingTime);

                    const downloadStart = Date.now();
                    const downloadResponse = await fetch(
                        "https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_272x92dp.png",
                        {
                            cache: "no-store",
                        }
                    );
                    const blob = await downloadResponse.blob();
                    const downloadTime = Date.now() - downloadStart;
                    const sizeInMB = blob.size / (1024 * 1024);
                    const speedMbps = (sizeInMB * 8) / (downloadTime / 1000);

                    setDownloadSpeed(speedMbps);

                    // if (pingTime < 100 && speedMbps > 1) {
                    //     setStatus("good");
                    // } else if (pingTime < 300 && speedMbps > 0.5) {
                    //     setStatus("medium");
                    // } else {
                    //     setStatus("poor");
                    // }
                }
            } catch {
                setPing(null);
                setDownloadSpeed(null);
            }
        };

        testConnection();
        const interval = setInterval(testConnection, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <View style={styles.container}>
            <View style={styles.details}>
                <View style={styles.row}>
                    <Text style={styles.label}>Type:</Text>
                    <Text style={styles.value}>{type || "---"}</Text>
                </View>

                <View style={styles.row}>
                    <Text style={styles.label}>Signal:</Text>
                    <Text style={styles.value}>
                        {signalStrength !== null ? `${signalStrength}%` : "---"}
                    </Text>
                </View>

                <View style={styles.row}>
                    <Text style={styles.label}>Ping:</Text>
                    <Text style={styles.value}>
                        {ping !== null ? `${ping} ms` : "---"}
                    </Text>
                </View>

                <View style={styles.row}>
                    <Text style={styles.label}>Speed:</Text>
                    <Text style={styles.value}>
                        {downloadSpeed !== null
                            ? `${downloadSpeed.toFixed(2)} Mbps`
                            : "---"}
                    </Text>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#000",
        padding: 20,
    },
    signal: {
        fontSize: 80,
        fontWeight: "bold",
        marginBottom: 20,
        letterSpacing: 4,
    },
    statusText: {
        fontSize: 32,
        fontWeight: "bold",
        marginBottom: 40,
    },
    details: {
        width: "100%",
        maxWidth: 300,
    },
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginVertical: 12,
    },
    label: {
        fontSize: 20,
        color: "#9CA3AF",
        fontWeight: "600",
    },
    value: {
        fontSize: 20,
        color: "#FFF",
        fontWeight: "400",
    },
});
