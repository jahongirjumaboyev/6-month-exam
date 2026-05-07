import { useState } from "react"



export default function CareerInner() {
    const [active, setActive] = useState("details")

    return (
        <div className="container">
            <div className="bg-[#ECF8F9] px-50 py-13 mt-20">
                <nav className="w-[626px] h-10 flex justify-center items-center gap-15 text-2xl leading-[36px] text-center">
                    <button onClick={() => setActive("details")}>Details {active === "details" && (
                        <div className="w-full h-1 bg-[#454DFD]"></div>)}</button>
                    <button onClick={() => setActive("requirements")}>Requirements {active === "requirements" && (
                        <div className="w-full h-1 bg-[#454DFD]"></div>)}</button>
                    <button onClick={() => setActive("responsibilities")}>Responsibilities {active === "responsibilities" && (
                        <div className="w-full h-1 bg-[#454DFD]"></div>)}</button>
                </nav>
                <div className="font-medium text-[16px] flex flex-col gap-4 mt-18">
                    {active === "details" && (
                        <ul className="flex flex-col gap-4">
                            <li>Create and edit video content for multi-platform use and distribution for social media channels</li>
                            <li>Design & Create highly engaging industry-related content in both photo, gif & video format</li>
                            <li>Publish Posts on various social media channels</li>
                            <li>Promote content on social networks and monitor engagement e.g. comments and shares</li>
                            <li>Research industry-related topics</li>
                            <li>Editing audio and sound design on projects</li>
                            <li>Engage in opportunities to develop original content and concepts for web and mobile</li>
                            <li>Research industry-related topics</li>
                        </ul>

                    )}
                    {active === "requirements" && (
                        <ul className="flex flex-col gap-4">
                            <li>MALUMOTLAR YANGILANDI</li>
                            <li>SDJFHKSDJFKJSDFKJSDBCKJSDCKSBDKJCBSDKJC</li>
                            <li>Publish Posts on various social mediSDLKFBNSDJFHa channels</li>
                            <li>PromSLDKFJSLInt on social networks and monitor engagement e.g. comments and shares</li>
                            <li>Research industry-related topics</li>
                            <li>Editing audio and sound design on projects</li>
                            <li>Engage in opportunities to develop original content and concepts for web and mobile</li>
                            <li>Research industry-related topics</li>
                        </ul>

                    )}
                    {active === "responsibilities" && (
                        <ul className="flex flex-col gap-4">
                            <li>LDKFNVKSJNFKJDladkscnlsdnckjsdc</li>
                            <li>skdfjnksjdbcksjdckKDJCNSKDJCN</li>
                            <li>Pusldknsldkncsocial mediSDLKFBNSDJFHa channels</li>
                            <li>PromSLDKFJSLInt on social networks and monitor engagement e.g. comments and shares</li>
                            <li>Research industry-related topics</li>
                            <li>Editing audio and sound design on projects</li>
                            <li>Engage in opportunities to develop original content and concepts for web and mobile</li>
                            <li>Research industry-related topics</li>
                        </ul>

                    )}
                </div>
            </div>
        </div>
    )
}
