import { personalInfo } from '../data/portfolioData'

export default function Footer() {
  return (
    <footer className="site-footer"><div className="section-inner footer-inner"><span>{personalInfo.name}</span><span>AI / Full-Stack / Computer Vision</span><a href="#home">Back to top</a></div></footer>
  )
}
