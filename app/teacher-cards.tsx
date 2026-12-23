import Image, { type StaticImageData } from "next/image";
import { UserRound } from "lucide-react";

type TeacherProfile = {
  id: string;
  name: string;
  specialty: string;
  bio?: string;
  photo?: StaticImageData;
};

const teachers: TeacherProfile[] = [];
const sampleCards = ["intro", "middle", "last"];

export function TeacherCards() {
  return (
    <section className="wrap section-space" id="teachers" aria-labelledby="teacher-title">
      <h2 id="teacher-title">Педагоги</h2>
      {teachers.length === 0 && <p className="intro">Имена, специализации и фотографии появятся после согласования с клубом.</p>}
      <div className="people-grid">
        {teachers.length > 0 ? teachers.map(({ id, name, specialty, bio, photo }) => (
          <article className="person-card" key={id}>
            {photo ? <Image className="person-photo" src={photo} alt={name} sizes="(max-width: 760px) calc(100vw - 32px), 33vw" /> : <PersonPlaceholder />}
            <div className="person-body">
              <h3>{name}</h3>
              <p>{specialty}</p>
              {bio && <p>{bio}</p>}
            </div>
          </article>
        )) : sampleCards.map((id) => (
          <article className="person-card" key={id}>
            <PersonPlaceholder />
            <div className="person-body">
              <h3>Карточка педагога</h3>
              <p>Профиль готовится</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function PersonPlaceholder() {
  return (
    <figure className="person-placeholder">
      <div className="person-portrait" aria-hidden="true"><UserRound size={60} strokeWidth={1.35} /></div>
      <figcaption>Демонстрационное изображение</figcaption>
    </figure>
  );
}
