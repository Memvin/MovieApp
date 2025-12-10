import React, { useEffect, useState } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonSearchbar,
  IonItem,
  IonLabel,
  IonList,
  IonAvatar,
  IonImg,
  IonIcon,
  IonSelect,
  IonSelectOption,
  IonText,
  IonSpinner
} from '@ionic/react';
import './Home.css';
import useApi from '../hooks/useApi';
import { SearchType } from '../models';
import { videocamOutline, tvOutline } from 'ionicons/icons';

interface SearchResult {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
  Type: string;
}

const Home: React.FC = () => {
  const { searchData } = useApi();

  const [searchTerm, setSearchTerm] = useState('');
  const [type, setType] = useState<SearchType>(SearchType.all);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      if (!searchTerm.trim()) {
        setResults([]);
        setError(null);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const result: any = await searchData(searchTerm, type);
        if (result.Response === 'True') {
          setResults(result.Search);
        } else {
          setResults([]);
          setError(result.Error || 'No results found.');
        }
      } catch (e) {
        setResults([]);
        setError('Failed to fetch data.');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [searchTerm, type]); // <- only rerun when term or type changes

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>My Movie App</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="ion-padding">
        <IonSearchbar
          debounce={300}
          onIonChange={e => setSearchTerm(e.detail.value ?? '')}
        />

        <IonItem>
          <IonLabel>Select Searchtype</IonLabel>
          <IonSelect
            value={type}
            onIonChange={e => setType(e.detail.value as SearchType)}
          >
            <IonSelectOption value={SearchType.all}>All</IonSelectOption>
            <IonSelectOption value={SearchType.movie}>Movie</IonSelectOption>
            <IonSelectOption value={SearchType.series}>Series</IonSelectOption>
            <IonSelectOption value={SearchType.episode}>Episode</IonSelectOption>
          </IonSelect>
        </IonItem>

        {loading && (
          <div style={{ marginTop: '20px', textAlign: 'center' }}>
            <IonSpinner />
          </div>
        )}

        {error && (
          <IonText color="danger">
            <p>{error}</p>
          </IonText>
        )}

        <IonList>
          {results.map((item: SearchResult) => (
            <IonItem key={item.imdbID} button>
              <IonAvatar slot="start">
                {item.Poster && item.Poster !== 'N/A' && (
                  <IonImg src={item.Poster} alt={item.Title} />
                )}
              </IonAvatar>
              <IonLabel className="ion-text-wrap">
                {item.Title}
              </IonLabel>
              {item.Type === 'movie' && (
                <IonIcon slot="end" icon={videocamOutline} />
              )}
              {item.Type === 'series' && (
                <IonIcon slot="end" icon={tvOutline} />
              )}
            </IonItem>
          ))}
        </IonList>
      </IonContent>
    </IonPage>
  );
};

export default Home;
