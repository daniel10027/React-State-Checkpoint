import React, { Component } from "react";
import "./App.css";

export default class App extends Component {

    state = {
        shows: false,
        elapsedSeconds: 0,
        person: {
            fullName: "Jean Marie Daniel Vianney Guedegbe",
            bio:
                "Software engineer passionate about Clean Architecture, Django/DRF and modern React. " +
                "Believer in tests, DX and good patterns.",
            imgSrc:
                "https://media.licdn.com/dms/image/v2/D4E03AQFU98jlI5oRGA/profile-displayphoto-scale_200_200/B4EZmMNhjaKsAY-/0/1758993980575?e=2147483647&v=beta&t=GHVPT9QE2L6hMEkxrb_WnL0kMynRpMcaxDNNWSVub3o",
            profession: "Ingénieur Logiciel",
        },
    };

    intervalId = null;

    // --- Lifecycle: démarrage du timer après le montage ---
    componentDidMount() {
        this.intervalId = setInterval(() => {
            this.setState((prev) => ({ elapsedSeconds: prev.elapsedSeconds + 1 }));
        }, 1000);
    }

    // --- Lifecycle: nettoyage ---
    componentWillUnmount() {
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
    }

    // --- Toggle de l'affichage du profil ---
    toggleShow = () => {
        this.setState((prev) => ({ shows: !prev.shows }));
    };

    // --- Utilitaire pour formater le temps hh:mm:ss ---
    formatTime = (s) => {
        const pad = (n) => String(n).padStart(2, "0");
        const hours = Math.floor(s / 3600);
        const minutes = Math.floor((s % 3600) / 60);
        const seconds = s % 60;
        return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
    };

    render() {
        const { shows, person, elapsedSeconds } = this.state;

        return (
            <div className="app">
                <div className="card">
                    <div className="header">
                        <div className="title">React State Checkpoint — Class Component</div>
                        <div className="timer">Mounted since: {this.formatTime(elapsedSeconds)}</div>
                    </div>

                    <div className="actions">
                        <button className="btn" onClick={this.toggleShow}>
                            {shows ? "Hide Profile" : "Show Profile"}
                        </button>
                    </div>

                    {shows && (
                        <div className="profile">
                            <img className="avatar" src={person.imgSrc} alt={person.fullName} />
                            <div className="info">
                                <h2>{person.fullName}</h2>
                                <div className="badge">{person.profession}</div>
                                <p className="bio">{person.bio}</p>
                            </div>
                        </div>
                    )}

                    <div className="footer">
                        Tip: Click “Show Profile” to toggle. The timer counts from component mount.
                    </div>
                </div>
            </div>
        );
    }
}
