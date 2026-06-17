import { useMemo, useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [people, setPeople] = useState("");
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  const [reservations, setReservations] = useState([
    {
      id: 1,
      name: "김민수",
      date: "2026-06-15",
      time: "18:30",
      people: 4,
    },
    {
      id: 2,
      name: "이서연",
      date: "2026-06-18",
      time: "12:00",
      people: 2,
    },
  ]);

  const resetForm = () => {
    setName("");
    setDate("");
    setTime("");
    setPeople("");
    setEditId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) {
      alert("예약자 이름을 입력해주세요.");
      return;
    }

    if (!date) {
      alert("예약 날짜를 선택해주세요.");
      return;
    }

    if (!time) {
      alert("예약 시간을 선택해주세요.");
      return;
    }

    if (!people || Number(people) <= 0) {
      alert("예약 인원 수를 1명 이상 입력해주세요.");
      return;
    }

    const reservationData = {
      id: editId || Date.now(),
      name: name.trim(),
      date,
      time,
      people: Number(people),
    };

    if (editId) {
      const updatedReservations = reservations.map((reservation) =>
        reservation.id === editId ? reservationData : reservation
      );

      setReservations(updatedReservations);
      resetForm();
      return;
    }

    setReservations([reservationData, ...reservations]);
    resetForm();
  };

  const handleEdit = (reservation) => {
    setEditId(reservation.id);
    setName(reservation.name);
    setDate(reservation.date);
    setTime(reservation.time);
    setPeople(String(reservation.people));
  };

  const handleDelete = (id) => {
    const isConfirm = window.confirm("해당 예약을 삭제하시겠습니까?");

    if (!isConfirm) {
      return;
    }

    const filteredReservations = reservations.filter(
      (reservation) => reservation.id !== id
    );

    setReservations(filteredReservations);

    if (editId === id) {
      resetForm();
    }
  };

  const filteredReservations = useMemo(() => {
    return reservations
      .filter((reservation) =>
        reservation.name.toLowerCase().includes(search.toLowerCase())
      )
      .sort((a, b) => {
        const firstDate = new Date(`${a.date}T${a.time}`);
        const secondDate = new Date(`${b.date}T${b.time}`);

        return firstDate - secondDate;
      });
  }, [reservations, search]);

  const totalPeople = useMemo(() => {
    return reservations.reduce(
      (total, reservation) => total + reservation.people,
      0
    );
  }, [reservations]);

  const upcomingCount = useMemo(() => {
    const now = new Date();

    return reservations.filter((reservation) => {
      const reservationDate = new Date(
        `${reservation.date}T${reservation.time}`
      );

      return reservationDate >= now;
    }).length;
  }, [reservations]);

  return (
    <div className="app">
      <main className="reservation-container">
        <section className="hero-section">
          <div>
            <p className="eyebrow">Reservation Manager</p>

            <h1>예약 관리 앱</h1>

            <p className="hero-description">
              예약자 이름, 날짜, 시간, 인원 수를 입력하고 예약 목록을 등록,
              수정, 삭제할 수 있는 React 실습 프로젝트입니다.
            </p>
          </div>

          <div className="hero-card">
            <span>오늘의 예약 관리</span>
            <strong>{reservations.length}건</strong>
            <p>현재 등록된 전체 예약 수</p>
          </div>
        </section>

        <section className="summary-grid">
          <article className="summary-card">
            <span>전체 예약</span>
            <strong>{reservations.length}</strong>
            <p>등록된 예약 건수</p>
          </article>

          <article className="summary-card">
            <span>예정 예약</span>
            <strong>{upcomingCount}</strong>
            <p>현재 시간 이후 예약</p>
          </article>

          <article className="summary-card">
            <span>총 인원</span>
            <strong>{totalPeople}</strong>
            <p>전체 예약 인원 합계</p>
          </article>
        </section>

        <section className="content-layout">
          <form className="reservation-form" onSubmit={handleSubmit}>
            <div className="form-header">
              <p>{editId ? "Edit Reservation" : "New Reservation"}</p>
              <h2>{editId ? "예약 수정" : "예약 등록"}</h2>
            </div>

            <label>
              예약자 이름
              <input
                type="text"
                placeholder="예: 홍길동"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>

            <label>
              예약 날짜
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </label>

            <label>
              예약 시간
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
              />
            </label>

            <label>
              인원 수
              <input
                type="number"
                min="1"
                placeholder="예: 2"
                value={people}
                onChange={(e) => setPeople(e.target.value)}
              />
            </label>

            <div className="form-button-group">
              <button type="submit" className="primary-button">
                {editId ? "수정 완료" : "예약 등록"}
              </button>

              {editId && (
                <button
                  type="button"
                  className="secondary-button"
                  onClick={resetForm}
                >
                  수정 취소
                </button>
              )}
            </div>
          </form>

          <section className="reservation-list-section">
            <div className="list-header">
              <div>
                <p>Reservation List</p>
                <h2>예약 목록</h2>
              </div>

              <input
                className="search-input"
                type="text"
                placeholder="예약자 이름 검색"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {filteredReservations.length === 0 ? (
              <div className="empty-box">
                <strong>예약 내역이 없습니다.</strong>
                <p>새로운 예약을 등록하거나 검색어를 다시 확인해주세요.</p>
              </div>
            ) : (
              <div className="reservation-list">
                {filteredReservations.map((reservation) => (
                  <article className="reservation-card" key={reservation.id}>
                    <div className="reservation-info">
                      <div className="avatar">
                        {reservation.name.slice(0, 1)}
                      </div>

                      <div>
                        <h3>{reservation.name}</h3>
                        <p>
                          {reservation.date} · {reservation.time}
                        </p>
                        <span>{reservation.people}명 예약</span>
                      </div>
                    </div>

                    <div className="reservation-actions">
                      <button
                        type="button"
                        className="edit-button"
                        onClick={() => handleEdit(reservation)}
                      >
                        수정
                      </button>

                      <button
                        type="button"
                        className="delete-button"
                        onClick={() => handleDelete(reservation.id)}
                      >
                        삭제
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </section>
      </main>
    </div>
  );
}

export default App;