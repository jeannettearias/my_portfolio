import PropTypes from 'prop-types';
import '../../styles/layout/_experience.scss';
import ExpChart from '../charts/ExpChart';

function Experience({ exp }) {

    //Include an If to include the company__card title if the logo is not available
    const renderNoLogoTitle = (company, logo) => {
        if (logo === 'images/icons/no_logo.jpg' || !logo) {
            return <h3 className='company__card'>{company}</h3>;
        }
        return null;
    }

    //seniority calculation
    const formatExperienceDuration = (dateInitial, dateFinal) => {
        if (!dateInitial || !dateFinal) return '0 months';

        const monthDifference =
            (dateFinal.getFullYear() - dateInitial.getFullYear()) * 12 +
            dateFinal.getMonth() - dateInitial.getMonth() -
            (dateFinal.getDate() < dateInitial.getDate() ? 1 : 0);
        const totalMonths = Math.max(monthDifference, 0);
        const years = Math.floor(totalMonths / 12);
        const months = totalMonths % 12;

        if (years === 0) return `${months} ${months === 1 ? 'month' : 'months'}`;

        const yearLabel = `${years} ${years === 1 ? 'year' : 'years'}`;
        return months > 0
            ? `${yearLabel} ${months} ${months === 1 ? 'month' : 'months'}`
            : yearLabel;
    };

    const renderExperienceCards = (experiences) => experiences.map((expJson, index) => (
        <article key={`${expJson.company}-${index}`} className='container__article'>
            <img className="line" src='images/Line.png' />
            <div className='time-line'>

                <article className='Down__content'>
                    <div className='left__experience'>
                        <div className='header__content'>
                            <div className='logo-container'>
                                <h3 className='company__card'>
                                    {renderNoLogoTitle(expJson.company, expJson.logo)}
                                </h3>
                                {expJson.logo && (
                                    <img className='logo' src={import.meta.env.BASE_URL + expJson.logo} />
                                )}
                            </div>
                            <img className='divider' src="images/Divider.png" />
                            <div className='dates'>
                                <div className='experience__years'>
                                    {
                                        expJson.start_date
                                            ? formatExperienceDuration(
                                                new Date(expJson.start_date),
                                                expJson.end_date === 'Currently' ? new Date() : new Date(expJson.end_date)
                                            )
                                            : 'N/A'
                                    }
                                </div>
                                <time className='date'>{expJson.start_date} - {expJson.end_date}</time>
                                <legend className='location'>{expJson.location}</legend>
                            </div>
                        </div>
                        <div className='down__content'>


                            {Array.isArray(expJson.description) ? (
                                <ul className='description__list'>
                                    {expJson.description.map((item, idx) => (
                                        <li className='item__list' key={idx}>{item}</li>
                                    ))}
                                </ul>
                            ) : (
                                <ul className='description__list'>
                                    {expJson.description.split('. ').map((item, idx) => (
                                        item.trim() && <li className='item__list' key={idx}>{item.trim()}</li>
                                    ))}
                                </ul>
                            )}
                            {expJson.projects && (
                                <ul className='description__list'>
                                    {expJson.projects.map((project, idx) => (
                                        <li key={idx} className='project__item'>
                                            <h4 className='project__title'>{project.title} | {project.Year}</h4>
                                            <ul>
                                                <li className='item__link'><p>{project.description}</p></li>
                                                <li className='item__link'>
                                                    <a href={project.link} target='_blank' rel='noopener noreferrer'>{project.link}</a>
                                                </li>
                                            </ul>
                                            {Array.isArray(project.skills) && project.skills.length > 0 && (
                                                <ul className='chips__container'>
                                                    {project.skills.map((skill, skillIdx) => (
                                                        <li key={skillIdx} className='chip'>{skill}</li>
                                                    ))}
                                                </ul>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>

                        <div className='experience__skills'>
                            <ul className='chips__container'>
                                {expJson.skills.map((skill, idx) => (
                                    <li key={idx} className="chip">{skill}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    <div className='right__experience'>
                        <div className='down__cards'>
                            <div className="card1">
                                <button className='Button-primary'>
                                    <img className='user_logo' src="images/icons/Button/User.svg" />
                                </button>
                                <div className='alignment'>
                                    <legend className='text__card1'>{expJson.role}</legend>
                                </div>
                            </div>
                            <div className='card2'>
                                <button className='Button-primary'>
                                    <img className='user_logo' src="images/icons/Button/House.svg" />
                                </button>
                                <div className='alignment'>
                                    <legend className='text__card2'>{expJson.location_type}</legend>
                                </div>
                            </div>
                            <div className="card3">
                                <button className='Button-primary'>
                                    <img className='user_logo' src="images/icons/Button/Clock.svg" />
                                </button>
                                <div className='alignment'>
                                    <legend className='text__card3'>{expJson.employment_type}</legend>
                                </div>
                            </div>
                        </div>
                        <ExpChart expChart={expJson} />
                    </div>
                </article>
            </div>
        </article>
    ));

    const pmExperiences = exp.filter((experience) =>
        /\b(project manager|agile lead|scrum master)\b/i.test(experience.role)
    );
    const productOwnerExperiences = exp.filter((experience) =>
        /\bproduct owner\b/i.test(experience.role)
    );
    const qaExperiences = exp.filter((experience) =>
        /\b(qa|qc|quality assurance|quality control|quality lead|test|testing|tester)\b/i.test(experience.role)
    );

    return (
        <>
            <section className='hero__section'>
                <label className="wip__label" htmlFor="WIP">WIP 🚧</label>
                <div className='hero__container'>
                    <div className='image__layout'>
                        <div className='experience__picture' />
                    </div>
                    <div className='hero__content'>
                        <h1 className='content__title'>About me!</h1>
                        <h2 className='content__subtitle'>
                            Passionate about learning</h2>
                        <div className='experience__content'>
                            <p className='content__text'>
                                I am passionate about learning, travel and technology, which I value for its ability to transform lives and optimize processes.
                                I have led projects as a Scrum Master, motivating teams, and more recently as a Project Manager, with a strategic and human focus.
                                My essence reflects curiosity, resilience and a constant commitment to growth.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
            <div className='margin__title__container'>
                <h1 className='margin__title'>Experience</h1>
            </div>
            <section className='experience__section'>
                <section className='container__section'>
                    <h2 className='section__title'>Product Owner & Business Analyst</h2>
                    {renderExperienceCards(productOwnerExperiences)}
                </section>
                <section className='container__section container__PM_section'>
                    <h2 className='section__title'>Project Manager</h2>
                    {renderExperienceCards(pmExperiences)}
                </section>
                <section className='container__section container__QA_section'>
                    <h2 className='section__title'>Quality Assurance</h2>
                    {renderExperienceCards(qaExperiences)}
                </section>
            </section>
        </>
    );
}

Experience.propTypes = {
    exp: PropTypes.arrayOf(
        PropTypes.shape({
            Company: PropTypes.string.isRequired,
            Role: PropTypes.string.isRequired,
            Employment_type: PropTypes.string,
            dateDifferenceInYears: PropTypes.func,
            start_date: PropTypes.string.isRequired,
            end_date: PropTypes.string.isRequired,
            Description: PropTypes.oneOfType([
                PropTypes.string,
                PropTypes.arrayOf(PropTypes.string)
            ]),
            Projects: PropTypes.arrayOf(
                PropTypes.shape({
                    Title: PropTypes.string.isRequired,
                    Year: PropTypes.number.isRequired,
                    Description: PropTypes.string.isRequired,
                    Link: PropTypes.string.isRequired
                })
            )
        })

    ).isRequired,
    chartOptions: PropTypes.object
};
export default Experience;

