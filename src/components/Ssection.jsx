function Section() {
  return (
    <div className="lg:mt-[100px] md:mt-[400px] sm:mt-[800px] min-[200px]:mt-[900px]">
      <h1 className="mb-[60px] text-center text-4xl">
        Наши <span className="text-cyan-700 font-semibold">преимущества</span>
      </h1>
      <div className="grid gap-4 lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 max-w-5xl ml-[15%]">
        <div className="w-[250px] h-[200px] bg-blue-200 rounded-[10px] p-5">
          <b className="text-center ml-[40px]">Лучшая химия</b>
          <p className="mt-[15px]">
            Цены у нас чуть выше, чем в среднем по рынку, поэтому можем себе
            позволить покупать лучшие средства 👍
          </p>
        </div>
        <div className="w-[250px] h-[200px] bg-blue-200 rounded-[10px] p-5">
          <b className="text-center ml-[40px]">Работаем с 2008 года</b>
          <p className="mt-[15px]">Каждый год мы лучше и лучше 👌</p>
        </div>
        <div className="w-[250px] h-[200px] bg-blue-200 rounded-[10px] p-5">
          <b className="text-center ml-[40px]">Лучшая химия</b>
          <p className="mt-[15px]">
            При этом у нас большой поток заказов, и именно поэтому, мы можем
            удерживать цены на минимальном уровне 💪
          </p>
        </div>
        <div className="w-[250px] h-[200px] bg-blue-200 rounded-[10px] p-5">
          <b className="text-center ml-[40px]">Лучшая химия</b>
          <p className="mt-[15px]">
            Наши мастера уже привыкли к мощной технике и морально не смогут
            работать слабыми моделями 😎
          </p>
        </div>
      </div>
    </div>
  );
}

export default Section;
