
const wordList = {
  "rojo": "red","tomate":"tomato","sangre":"blood","naranja":"orange","calabaza":"pumpkin",
  "zanahoria":"carrot","amarillo":"yellow","limón":"lemon","sol":"sun","verde":"green",
  "hierba":"grass","rana":"frog","azul":"blue","cielo":"sky","océano":"ocean","negro":"black",
  "noche":"night","mosca":"fly","blanco":"white","nieve":"snow","leche":"milk","rosa":"pink",
  "lengua":"tongue","algodón de azúcar":"cotton candy","marrón":"brown","chocolate":"chocolate",
  "madera":"wood","gris":"grey","elefante":"elephant","roca":"rock","morado":"purple",
  "uvas":"grapes","berengena":"eggplant","lunes":"monday","martes":"tuesday",
  "miércoles":"wednesday","jueves":"thursday","viernes":"friday","sábado":"saturday",
  "domingo":"sunday","yo":"i","tú":"you","el":"he","ella":"she","eso":"it","nosotros":"we",
  "vosotros":"you (plural)","ellos":"they","uno":"one","dos":"two","tres":"three",
  "cuatro":"four","cinco":"five","seis":"six","siete":"seven","ocho":"eight","nueve":"nine",
  "diez":"ten","once":"eleven","doce":"twelve","trece":"thirteen","catorce":"fourteen",
  "quince":"fifteen","dieciséis":"sixteen","diecisiete":"seventeen","dieciocho":"eighteen",
  "diecinueve":"nineteen","veinte":"twenty","terreno":"land","bosque":"forest",
  "suelo":"ground","lago":"lake","hoja":"leaf","hojas":"leaves","montaña":"mountain",
  "río":"river","tractor":"tractor","despertarse":"wake up","levantarse":"get up",
  "darse una ducha":"take a shower","vestirse":"get dressed","desayunar":"have breakfast",
  "cepillo de dientes":"toothbrush","pasta de dientes":"toothpaste","toalla":"towel"
};

function App() {
  const [words] = React.useState(() =>
    Object.entries(wordList).sort(() => Math.random() - 0.5)
  );
  const [index, setIndex] = React.useState(0);
  const [input, setInput] = React.useState("");
  const [feedback, setFeedback] = React.useState("");

  const current = words[index];

  const check = () => {
    if (input.trim().toLowerCase() === current[1].toLowerCase()) {
      setFeedback("✅ Correcto");
    } else {
      setFeedback("❌ Incorrecto. Respuesta: " + current[1]);
    }
  };

  const next = () => {
    setInput("");
    setFeedback("");
    setIndex(i => i + 1);
  };

  if (!current) return <h2 className="text-2xl">Juego terminado</h2>;

  return (
    <div className="max-w-xl mx-auto space-y-4 text-center">
      <h2 className="text-xl font-semibold">Traduce: {current[0]}</h2>
      <input
        className="border p-2 w-full rounded"
        placeholder="Escribe en inglés"
        value={input}
        onChange={e => setInput(e.target.value)}
      />
      <button className="bg-blue-500 text-white p-2 w-full rounded" onClick={check}>
        Comprobar
      </button>
      {feedback && <p className="text-lg">{feedback}</p>}
      {feedback && (
        <button className="bg-green-500 text-white p-2 w-full rounded" onClick={next}>
          Siguiente
        </button>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
