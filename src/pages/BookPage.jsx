import React, { useState } from "react";
import books from "../helpers/cards.data";
import CreateBookFormComponent from "../components/CreateBookFormComponent";
import HeaderComponent from "../components/HeaderComponent";

const BookPage = () => {
  const [bookCard, setBookCard] = useState(books);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const handleAddBook = (newBook) => {
    const bookWithId = {
      id: bookCard.length + 1,
      ...newBook,
    };
    setBookCard([...bookCard, bookWithId]);
  };

  return (
    <>
      <HeaderComponent onOpen={openModal} />
      <div className="flex justify-center items-center gap-4 flex-wrap !mt-[34px] !p-4">
        {bookCard.map((book) => (
          <div
            key={book.id}
            className="w-[634px] !pl-[30px] !py-[15px] flex justify-center items-center gap-[28px] rounded-2xl shadow-[2px_1px_20px_1px_#00000040] bg-white">
            <img
              className="w-[72px] h-[108px]"
              src={book.image}
              alt="image_book"
            />
            <div className="flex justify-center items-start flex-col gap-[12px]">
              <div className="flex justify-center items-start flex-col gap-2">
                <h2 className="text-[24px] font-semibold text-black">
                  {book.name}
                </h2>
                <p className="text-[12px] text-gray-500">{book.author}</p>
              </div>
              <p className="text-[12px] text-black w-[524px]">
                {book.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <CreateBookFormComponent
        isOpen={isModalOpen}
        onClose={closeModal}
        onAdd={handleAddBook}
      />
    </>
  );
};

export default BookPage;
