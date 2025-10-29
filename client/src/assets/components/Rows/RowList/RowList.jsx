import React from "react";
import Row from "../Row/Row";
import Request from "../../utils/Request";
import './rowList.scss';
import { useTranslation } from 'react-i18next';

const categoryRows = {
  tv: [
    { title: "TV Movies", fetchUrl: Request.fetchTVMovie },
    { title: "Comedy", fetchUrl: Request.fetchComedyMovies },
    { title: "Drama", fetchUrl: Request.fetchDrama },
    { title: "Thriller", fetchUrl: Request.fetchThriller },
    { title: "Mystery", fetchUrl: Request.fetchMystery },
    { title: "Crime", fetchUrl: Request.fetchCrime },
    { title: "Animation", fetchUrl: Request.fetchAnimation },
  ],
  movie: [
    { title: "Family", fetchUrl: Request.fetchFamily, isLargeRow: true },
    { title: "Action", fetchUrl: Request.fetchAction },
    { title: "Adventure", fetchUrl: Request.fetchAdventure },
    { title: "Romance", fetchUrl: Request.fetchRomance },
    { title: "Science Fiction", fetchUrl: Request.fetchScienceFiction },
    { title: "Horror", fetchUrl: Request.fetchHorror },
    { title: "Western", fetchUrl: Request.fetchWestern },
  ],
  latest: [
    { title: "Latest", fetchUrl: Request.fetchLatest },
    { title: "Documentary", fetchUrl: Request.fetchDocumentary },
    { title: "Music", fetchUrl: Request.fetchMusic },
    { title: "History", fetchUrl: Request.fetchHistory },
  ],
};

const allRows = [
  ...categoryRows.movie,
  ...categoryRows.tv,
  ...categoryRows.latest,
];

const RowList = ({ category }) => {
  const { t } = useTranslation();
  const rows = category ? categoryRows[category] || [] : allRows;

  if (rows.length === 0) return <p className="row_list_empty">{t('no_rows_available') || 'No rows available'}</p>;

  return (
    <div className="row_list">
      <h2>{t('trending') || 'Trending Now'}</h2>
      {rows.map((row, index) => (
        <Row
          key={index}
          title={t(row.title) || row.title}
          fetchUrl={row.fetchUrl}
          isLargeRow={row.isLargeRow || false}
        />
      ))}
    </div>
  );
};

export default RowList;
