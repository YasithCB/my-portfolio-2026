"use client";

import ImageView from "@components/ImageView";
import AppData from "@data/app.json";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import ProgressBar from "progressbar.js";

// Dedicated Circle Progress Component
const CircleProgressItem = ({ item }) => {
    const containerRef = useRef(null);
    const barRef = useRef(null);

    useEffect(() => {
        if (!containerRef.current) return;

        // Destroy existing instance & clear container inner HTML (fixes duplicate circles in React Strict Mode)
        if (barRef.current) {
            barRef.current.destroy();
            barRef.current = null;
        }
        containerRef.current.innerHTML = "";

        const bar = new ProgressBar.Circle(containerRef.current, {
            strokeWidth: 7,
            easing: "easeInOut",
            duration: 1400,
            color: "#FFB400",
            trailColor: "#191923",
            trailWidth: 7,
            svgStyle: null,
            step: (state, circle) => {
                circle.setText(Math.round(circle.value() * 100));
            },
        });

        if (bar.text) {
            bar.text.style.fontFamily = '"Poppins", sans-serif';
            bar.text.style.fontSize = "12px";
            bar.text.style.color = "#CACACE";
        }

        const targetValue = item.value > 1 ? item.value / 100 : item.value;
        bar.animate(targetValue);
        barRef.current = bar;

        return () => {
            if (barRef.current) {
                barRef.current.destroy();
                barRef.current = null;
            }
            if (containerRef.current) {
                containerRef.current.innerHTML = "";
            }
        };
    }, [item.value]);

    return (
        <div className="art-lang-skills-item">
            <div ref={containerRef} className="art-cirkle-progress" />
            <h6>{item.label}</h6>
        </div>
    );
};

// Dedicated Line Progress Component
const LineProgressItem = ({ item }) => {
    const containerRef = useRef(null);
    const barRef = useRef(null);

    useEffect(() => {
        if (!containerRef.current) return;

        if (barRef.current) {
            barRef.current.destroy();
            barRef.current = null;
        }
        containerRef.current.innerHTML = "";

        const bar = new ProgressBar.Line(containerRef.current, {
            strokeWidth: 1.7,
            easing: "easeInOut",
            duration: 1400,
            color: "#FFB400",
            trailColor: "#191923",
            trailWidth: 1.7,
            svgStyle: { width: "100%", height: "100%" },
            step: (state, bar) => {
                bar.setText(Math.round(bar.value() * 100) + "%");
            },
        });

        if (bar.text) {
            bar.text.style.fontFamily = '"Poppins", sans-serif';
            bar.text.style.fontSize = "12px";
            bar.text.style.color = "#CACACE";
        }

        const targetValue = item.value > 1 ? item.value / 100 : item.value;
        bar.animate(targetValue);
        barRef.current = bar;

        return () => {
            if (barRef.current) {
                barRef.current.destroy();
                barRef.current = null;
            }
            if (containerRef.current) {
                containerRef.current.innerHTML = "";
            }
        };
    }, [item.value]);

    return (
        <div className="art-hard-skills-item">
            <div className="art-skill-heading">
                <h6>{item.label}</h6>
            </div>
            <div className="art-line-progress">
                <div ref={containerRef} className="art-line-progress-item" />
            </div>
        </div>
    );
};

const InfoBarModule = () => {
    const [toggle, setToggle] = useState(false);

    const barOpen = () => {
        setToggle(!toggle);
        if (!toggle) {
            document.querySelector(".art-content")?.classList.add("art-active");
        } else {
            document.querySelector(".art-content")?.classList.remove("art-active");
        }
    };

    return (
        <>
            {/* info bar */}
            <div className={`art-info-bar ${toggle ? "art-active" : ""}`}>
                {/* menu bar frame */}
                <div className="art-info-bar-frame">
                    {/* info bar header */}
                    <div className="art-info-bar-header">
                        <div className={`art-info-bar-btn ${toggle ? "art-active" : ""}`} onClick={() => barOpen()}>
                            <i className="fas fa-ellipsis-v"></i>
                        </div>
                    </div>

                    <div className="art-header">
                        <div className="art-avatar">
                            <a data-fancybox="avatar" data-no-swup href={AppData.profile.avatar} className="art-avatar-curtain">
                                <img src={AppData.profile.avatar} alt="avatar" />
                                <i className="fas fa-expand"></i>
                            </a>
                            <div className="art-lamp-light">
                                <div className="art-available-lamp"></div>
                            </div>
                        </div>
                        <h5 className="art-name mb-10"><Link href="/">{AppData.profile.name}</Link></h5>
                        <div className="art-sm-text" dangerouslySetInnerHTML={{ __html: AppData.profile.role }} />
                    </div>

                    {/* scroll frame */}
                    <div id="scrollbar2" className="art-scroll-frame">
                        <div className="art-table p-15-15">
                            <ul>
                                {AppData.profile.info.map((item, key) => (
                                    <li key={`profile-info-item-${key}`}>
                                        <h6>{item.label}:</h6>
                                        <span>{item.value}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="art-ls-divider"></div>

                        {/* language skills */}
                        <div className="art-lang-skills p-30-15">
                            {AppData.profile.skills.language.map((item, key) => (
                                <CircleProgressItem key={`profile-skills-lang-item-${key}`} item={item} />
                            ))}
                        </div>

                        <div className="art-ls-divider"></div>

                        {/* hard skills */}
                        <div className="art-hard-skills p-30-15">
                            {AppData.profile.skills.hard.map((item, key) => (
                                <LineProgressItem key={`profile-skills-hard-item-${key}`} item={item} />
                            ))}
                        </div>

                        <div className="art-ls-divider my-4"></div>

                        <ul className="art-knowledge-list p-15-0">
                            <p className="text-white text-uppercase">Programming Knowledge</p>
                            {AppData.profile.skills.knowledge_software.map((item, key) => (
                                <li key={`profile-skills-knowledge-item-${key}`}>{item.label}</li>
                            ))}
                        </ul>

                        <ul className="art-knowledge-list p-15-0">
                            <p className="text-white text-uppercase">Designing Knowledge</p>
                            {AppData.profile.skills.knowledge_graphic.map((item, key) => (
                                <li key={`profile-skills-knowledge-item-${key}`}>{item.label}</li>
                            ))}
                        </ul>

                        <div className="art-ls-divider my-4"></div>

                        <div className="art-links-frame p-15-15 pb-5">
                            <a href={AppData.profile.resume} className="art-link" download data-no-swup target="_blank">
                                Download cv <i className="fas fa-download"></i>
                            </a>
                        </div>
                    </div>

                    <div className="art-ls-social">
                        {AppData.social.map((item, key) => (
                            <a href={item.link} key={`profile-social-item-${key}`} target="_blank" title={item.title}>
                                <i className={item.icon}></i>
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            <ImageView />
        </>
    );
};

export default InfoBarModule;