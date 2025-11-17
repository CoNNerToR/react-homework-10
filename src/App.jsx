import {Container, Content, Footer, Header, Input, Sidebar} from "rsuite";
import AlbumSidebar from "./components/AlbumSidebar";
import React, {useEffect, useState} from "react";
import PhotoGrid from "./components/PhotoGrid.jsx";
import PhotoModal from "./components/PhotoModal.jsx";


function App() {
    const [isLoadingAlbums, setIsLoadingAlbums] = useState(false);
    const [isLoadingPhotos, setIsLoadingPhotos] = useState(false);
    const [isLoadingModal, setIsLoadingModal] = useState(false);
    const [albums, setAlbums] = useState([]);
    const [albumPhotosCache, setAlbumPhotosCache] = useState({});
    const [searchAlbums, setSearchAlbums] = useState(
        () => localStorage.getItem("searchAlbums") || ''
    )
    const [selectedAlbumId, setSelectedAlbumId] = useState(
        () => localStorage.getItem("selectedAlbumId") || null
    );
    const [photos, setPhotos] = useState([]);
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedPhoto, setSelectedPhoto] = useState(null);


    useEffect(() => {
        localStorage.setItem("searchAlbums", searchAlbums);
    }, [searchAlbums]);


    useEffect(() => {
        if (selectedAlbumId !== null) {
            localStorage.setItem("selectedAlbumId", selectedAlbumId);
        }
    }, [selectedAlbumId]);



    const handleSearchAlbums = (searchAlbums) => {
        setSearchAlbums(searchAlbums);
    }

    const filteredAlbums = albums.filter((album) =>
        album.title.toLowerCase().includes(searchAlbums.toLowerCase())
    );


    useEffect(() => {
         const loadAlbums  = async () => {
             setIsLoadingAlbums(true);
             let data = await fetch('https://jsonplaceholder.typicode.com/albums');
             data = await data.json();
             setAlbums(data);
             setIsLoadingAlbums(false);
         }
        loadAlbums();
    },[]);

    useEffect(() => {

        const fetchPhotos  = async () => {
            if (!selectedAlbumId) return;
            if (albumPhotosCache[selectedAlbumId]) {
                // setState асинхронно
                setPhotos(albumPhotosCache[selectedAlbumId]);
                setIsLoadingPhotos(false);
                return;
            }

            setIsLoadingPhotos(true);
            setPhotos([]);

            let data = await fetch(`https://jsonplaceholder.typicode.com/photos?albumId=${selectedAlbumId}&_limit=20`);
            data = await data.json();
            data = data.map(item => ({
                ...item,
                url: item.url.replace("https://via.placeholder.com", "https://dummyimage.com"),
                thumbnailUrl: item.thumbnailUrl.replace("https://via.placeholder.com", "https://dummyimage.com")
            }));

            setAlbumPhotosCache(prev => ({
                ...prev,
                [selectedAlbumId]: data
            }));

            setPhotos(data);
            setIsLoadingPhotos(false);
        }
        fetchPhotos ();

    },[selectedAlbumId])

    const handleOpenModal = (photo) => {
        setSelectedPhoto(photo);
        setModalOpen(true);
    };

    const handleCloseModal = () => {
        setSelectedPhoto(null);
        setModalOpen(false);
    };

    const handleNextPhoto = () => {
        if (!selectedPhoto) return;
        setIsLoadingModal(true)
        const currentIndex = photos.findIndex((p) => p.id === selectedPhoto.id);
        const nextIndex = (currentIndex + 1) % photos.length;
        setSelectedPhoto(photos[nextIndex]);
        setIsLoadingModal(false)
    };

    const handlePrevPhoto = () => {
        if (!selectedPhoto) return;
        setIsLoadingModal(true)
        const currentIndex = photos.findIndex((p) => p.id === selectedPhoto.id);
        const prevIndex = (currentIndex - 1 + photos.length) % photos.length;
        setSelectedPhoto(photos[prevIndex]);
        setIsLoadingModal(false)
    };


  return (
      <Container style={{ height: "100vh"}}>
          <Sidebar className='sidebar-scroll'>
              <Input placeholder="Search" value={searchAlbums} onChange={handleSearchAlbums} className='sidebar-input'/>

                <AlbumSidebar
                    albums={ filteredAlbums }
                    onSelectAlbum={setSelectedAlbumId}
                    isLoading={isLoadingAlbums}
                />
          </Sidebar>
          <Container>
              <Header>Header</Header>
              <Content  className='sidebar-scroll'>
                  <PhotoGrid
                      photos={photos}
                      onPhotoClick={handleOpenModal}
                      isLoading={isLoadingPhotos}
                  />
              </Content>
              <Footer>Footer</Footer>
          </Container>

          {selectedPhoto && (
              <PhotoModal
                  show={modalOpen}
                  onClose={handleCloseModal}
                  photo={selectedPhoto}
                  onNext={handleNextPhoto}
                  onPrev={handlePrevPhoto}
                  isLoading={isLoadingModal}
              />
          )}

      </Container>


  )
}

export default App
