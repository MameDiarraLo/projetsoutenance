

"use client"

export default function ExercicesHydrocarbures() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-100">
      {/* Header Section */}
      {/* <div className="bg-gradient-to-r from-orange-600 to-amber-600 text-white py-12 px-6 shadow-lg">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
            <span className="text-2xl">🧪</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Exercices - Les Hydrocarbures</h1>
          <p className="text-orange-100 text-lg max-w-2xl mx-auto">
            Testez vos connaissances sur les hydrocarbures avec ces exercices pratiques
          </p>
        </div>
      </div> */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-400 text-white py-12 px-6 shadow-lg">
  <div className="max-w-4xl mx-auto text-center">
    <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
      <span className="text-2xl">🧪</span>
    </div>
    <h1 className="text-4xl md:text-5xl font-bold mb-4">Exercices - Les Hydrocarbures</h1>
    <p className="text-blue-100 text-lg max-w-2xl mx-auto">
      Testez vos connaissances sur les hydrocarbures avec ces exercices pratiques
    </p>
  </div>
</div>


      <div className="max-w-4xl mx-auto px-6 py-10 space-y-8">
        {/* Exercice 1 */}
        <div className="bg-white rounded-2xl shadow-lg border border-orange-100 overflow-hidden">
          <div className="bg-gradient-to-r from-orange-500 to-amber-500 text-white px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-sm font-bold">
                1
              </div>
              <h2 className="text-2xl font-bold">Exercice 1</h2>
            </div>
          </div>
          <div className="p-6 space-y-6">
            <div className="bg-orange-50 rounded-xl p-5 border-l-4 border-orange-400">
              <h3 className="text-lg font-semibold mb-3 text-orange-800 flex items-center gap-2">
                <span className="text-orange-500">📝</span>
                1.1 Complète les phrases suivantes :
              </h3>
              <div className="bg-white rounded-lg p-4 text-gray-700 leading-relaxed shadow-sm">
                <p className="whitespace-pre-line">
                  Les hydrocarbures sont des composés ne contenant que les éléments{" "}
                  <span className="bg-yellow-200 px-2 py-1 rounded">………….. </span>et{" "}
                  <span className="bg-yellow-200 px-2 py-1 rounded">............ </span>
                  Le composé de formule brute 𝐶₄𝐻₁₀ appartient à la famille des{" "}
                  <span className="bg-yellow-200 px-2 py-1 rounded">........... </span>
                  Son nom est le <span className="bg-yellow-200 px-2 py-1 rounded">............. </span>
                  La combustion complète d'un <span className="bg-yellow-200 px-2 py-1 rounded">…</span> produit de
                  l'eau et du dioxyde de carbone. Sa combustion incomplète produit du carbone{" "}
                  <span className="bg-yellow-200 px-2 py-1 rounded">…</span> et d'autres produits dont certains sont
                  toxiques comme le monoxyde de <span className="bg-yellow-200 px-2 py-1 rounded">….</span>
                  Les alcènes sont des <span className="bg-yellow-200 px-2 py-1 rounded">….</span> On peut citer entre
                  autres l'<span className="bg-yellow-200 px-2 py-1 rounded">…</span> de formule brute{" "}
                  <span className="bg-yellow-200 px-2 py-1 rounded">….</span>
                  Leur formule générale est <span className="bg-yellow-200 px-2 py-1 rounded">...</span> L'acétylène ou
                  éthyne (𝐶₂𝐻₂) appartient à la famille des <span className="bg-yellow-200 px-2 py-1 rounded">…</span>
                </p>
              </div>
            </div>

            <div className="bg-blue-50 rounded-xl p-5 border-l-4 border-blue-400">
              <h3 className="text-lg font-semibold mb-3 text-blue-800 flex items-center gap-2">
                <span className="text-blue-500">⚖️</span>
                1.2 Complète puis équilibre les équations de combustion :
              </h3>
              <div className="space-y-3">
                {["𝐶₄𝐻₁₀ + … → 𝐶𝑂₂ + 𝐻₂𝑂", "𝐶₂𝐻₄ + 𝑂₂ → … + 𝐻₂𝑂", "𝐶₂𝐻₂ + 𝑂₂ → 𝐶𝑂₂ + …"].map((equation, index) => (
                  <div key={index} className="bg-white rounded-lg p-4 shadow-sm border border-blue-100">
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </span>
                      <code className="text-lg font-mono text-gray-800">{equation}</code>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Exercice 2 */}
        <div className="bg-white rounded-2xl shadow-lg border border-orange-100 overflow-hidden">
          <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-sm font-bold">
                2
              </div>
              <h2 className="text-2xl font-bold">Exercice 2 : Vrai ou Faux</h2>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {[
                "2.1 Un hydrocarbure est formé uniquement d'atomes de carbone et d'hydrogène.",
                "2.2 À la température ordinaire tous les hydrocarbures sont gazeux.",
                "2.3 La combustion complète d'un hydrocarbure produit de l'eau et du dihydrogène.",
                "2.4 On peut préparer du méthane par action de l'eau chaude sur du carbure d'aluminium.",
                "2.5 Les alcynes ont pour formule générale 𝐶ₙ𝐻₂ₙ₋₂",
              ].map((statement, index) => (
                <div
                  key={index}
                  className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <span className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">
                      {index + 1}
                    </span>
                    <p className="text-gray-800 flex-1">{statement}</p>
                    <div className="flex gap-2 flex-shrink-0">
                      <button className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium hover:bg-green-200 transition-colors">
                        Vrai
                      </button>
                      <button className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium hover:bg-red-200 transition-colors">
                        Faux
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Exercice 3 */}
        <div className="bg-white rounded-2xl shadow-lg border border-orange-100 overflow-hidden">
          <div className="bg-gradient-to-r from-purple-500 to-violet-500 text-white px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-sm font-bold">
                3
              </div>
              <h2 className="text-2xl font-bold">Exercice 3</h2>
            </div>
          </div>
          <div className="p-6 space-y-6">
            <div className="bg-purple-50 rounded-xl p-5 border-l-4 border-purple-400">
              <h3 className="text-lg font-semibold mb-4 text-purple-800 flex items-center gap-2">
                <span className="text-purple-500">✏️</span>
                3.1 Complète en choisissant le bon mot :
              </h3>
              <div className="space-y-3">
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <p className="text-gray-800">
                    <span className="font-medium">3.1.1</span> Les hydrocarbures sont des corps{" "}
                    <span className="bg-yellow-200 px-2 py-1 rounded font-medium">moléculaires/atomiques</span>{" "}
                    constitués uniquement de carbone et d'hydrogène.
                  </p>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <p className="text-gray-800">
                    <span className="font-medium">3.1.2</span> Les alcanes ont pour{" "}
                    <span className="bg-yellow-200 px-2 py-1 rounded font-medium">formule brute/formule générale</span>{" "}
                    CₙH₂ₙ₊₂
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-indigo-50 rounded-xl p-5 border-l-4 border-indigo-400">
              <h3 className="text-lg font-semibold mb-4 text-indigo-800 flex items-center gap-2">
                <span className="text-indigo-500">🎯</span>
                3.2 Choisis la bonne réponse :
              </h3>
              <div className="space-y-4">
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <p className="text-gray-800 mb-3">
                    <span className="font-medium">3.2.1</span> Les alcènes ont pour formule générale :
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["CₙH₂ₙ₊₂", "CₙH₂ₙ", "CₙH₂ₙ₋₂"].map((option, index) => (
                      <button
                        key={index}
                        className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200 transition-colors font-mono"
                      >
                        {String.fromCharCode(97 + index)}) {option}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <p className="text-gray-800 mb-3">
                    <span className="font-medium">3.2.2</span> Les alcynes sont des hydrocarbures :
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["saturés", "non saturés", "insaturés"].map((option, index) => (
                      <button
                        key={index}
                        className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200 transition-colors"
                      >
                        {String.fromCharCode(97 + index)}) {option}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Exercice 4 */}
        <div className="bg-white rounded-2xl shadow-lg border border-orange-100 overflow-hidden">
          <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-sm font-bold">
                4
              </div>
              <h2 className="text-2xl font-bold">Exercice 4</h2>
            </div>
          </div>
          <div className="p-6">
            <div className="grid gap-4">
              {[
                "4.1 Donne le nom et la famille de l'hydrocarbure de formule brute C₄H₁₀.",
                "4.2 Écris l'équation-bilan de sa combustion complète.",
                "4.3 Calcule la quantité de matière contenue dans 13 kg de C₄H₁₀.",
                "4.4 Combien de jours dure la bouteille si on consomme 25 moles par jour ?",
              ].map((question, index) => (
                <div key={index} className="bg-red-50 rounded-lg p-4 border border-red-100">
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">
                      {index + 1}
                    </span>
                    <p className="text-gray-800">{question}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Exercices 5 à 10 */}
        <div className="bg-white rounded-2xl shadow-lg border border-orange-100 overflow-hidden">
          <div className="bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-sm font-bold">
                5-10
              </div>
              <h2 className="text-2xl font-bold">Exercices 5 à 10</h2>
            </div>
          </div>
          <div className="p-6">
            <div className="space-y-8">
              {/* Exercice 5 */}
              <div className="bg-teal-50 rounded-xl p-5 border-l-4 border-teal-400">
                <h3 className="text-lg font-bold mb-4 text-teal-800 flex items-center gap-2">
                  <span className="text-teal-500">🔥</span>
                  Exercice 5 - Chalumeau oxyacétylénique
                </h3>
                <div className="bg-white rounded-lg p-4 space-y-3 shadow-sm">
                  <p className="text-gray-700">Le chalumeau oxyacétylénique utilise l'acétylène (C₂H₂).</p>
                  <div className="space-y-2 text-sm">
                    <p>
                      <span className="font-medium">5.1</span> Écris la formule brute.
                    </p>
                    <p>
                      <span className="font-medium">5.2</span> Écris l'équation-bilan.
                    </p>
                    <p>
                      <span className="font-medium">5.3.1</span> Masse d'éthyne brûlée si 80 g d'O₂ donnent 88 g CO₂ +
                      18 g H₂O.
                    </p>
                    <p>
                      <span className="font-medium">5.3.2</span> Quelle loi utilises-tu ?
                    </p>
                  </div>
                </div>
              </div>

              {/* Exercice 6 */}
              <div className="bg-blue-50 rounded-xl p-5 border-l-4 border-blue-400">
                <h3 className="text-lg font-bold mb-4 text-blue-800 flex items-center gap-2">
                  <span className="text-blue-500">⚗️</span>
                  Exercice 6 - Alcane de masse molaire 58 g/mol
                </h3>
                <div className="bg-white rounded-lg p-4 space-y-2 shadow-sm text-sm">
                  <p>
                    <span className="font-medium">6.1</span> Formule générale des alcanes ?
                  </p>
                  <p>
                    <span className="font-medium">6.2</span> Trouve la formule brute et son nom.
                  </p>
                  <p>
                    <span className="font-medium">6.3</span> Combustion → 4 moles CO₂.
                  </p>
                  <p>
                    <span className="font-medium">6.4</span> Masse utilisée ?
                  </p>
                </div>
              </div>

              {/* Exercice 7 */}
              <div className="bg-green-50 rounded-xl p-5 border-l-4 border-green-400">
                <h3 className="text-lg font-bold mb-4 text-green-800 flex items-center gap-2">
                  <span className="text-green-500">🧮</span>
                  Exercice 7 - Alcane à 6 atomes d'H
                </h3>
                <div className="bg-white rounded-lg p-4 space-y-2 shadow-sm text-sm">
                  <p className="text-gray-600 mb-2">VM = 25 L/mol</p>
                  <p>
                    <span className="font-medium">7.1</span> Formule brute et nom.
                  </p>
                  <p>
                    <span className="font-medium">7.2.1</span> Équation-bilan (2,5 L O₂ consommé)
                  </p>
                  <p>
                    <span className="font-medium">7.2.2</span> Masse d'alcane brûlée
                  </p>
                  <p>
                    <span className="font-medium">7.2.3</span> Volume de CO₂ formé
                  </p>
                </div>
              </div>

              {/* Exercice 8 */}
              <div className="bg-purple-50 rounded-xl p-5 border-l-4 border-purple-400">
                <h3 className="text-lg font-bold mb-4 text-purple-800 flex items-center gap-2">
                  <span className="text-purple-500">🔬</span>
                  Exercice 8 - Analyse de combustion
                </h3>
                <div className="bg-white rounded-lg p-4 space-y-2 shadow-sm text-sm">
                  <p className="text-gray-600 mb-2">Donnée : VM = 24 L/mol</p>
                  <p>
                    <span className="font-medium">8.1</span> Combustion de 1,16 g d'un alcane produit 3,52 g CO₂ + 1,8 g
                    H₂O.
                  </p>
                  <p className="ml-4">
                    <span className="font-medium">8.1.1</span> Vérifie que c'est C₄H₁₀
                  </p>
                  <p className="ml-4">
                    <span className="font-medium">8.1.2</span> Détection du CO₂ ?
                  </p>
                  <p>
                    <span className="font-medium">8.2</span> Combien de dioxygène faut-il pour brûler 13 kg d'alcane ?
                  </p>
                </div>
              </div>

              {/* Exercice 9 */}
              <div className="bg-orange-50 rounded-xl p-5 border-l-4 border-orange-400">
                <h3 className="text-lg font-bold mb-4 text-orange-800 flex items-center gap-2">
                  <span className="text-orange-500">⚡</span>
                  Exercice 9 - Décomposition du carbure d'aluminium
                </h3>
                <div className="bg-white rounded-lg p-4 shadow-sm text-sm">
                  <p>
                    Calcule la masse et le volume (dans les CNTP) de méthane que l'on obtient en décomposant 26 g de
                    carbure d'aluminium (Al₄C₃) par de l'eau (H₂O).
                  </p>
                </div>
              </div>

              {/* Exercice 10 */}
              <div className="bg-indigo-50 rounded-xl p-5 border-l-4 border-indigo-400">
                <h3 className="text-lg font-bold mb-4 text-indigo-800 flex items-center gap-2">
                  <span className="text-indigo-500">🚗</span>
                  Exercice 10 - GPL et pollution
                </h3>
                <div className="bg-white rounded-lg p-4 space-y-3 shadow-sm text-sm">
                  <p className="text-gray-600">Le volume molaire des gaz est de 24 L.mol⁻¹</p>
                  <p>
                    Le gaz de pétrole liquéfié (GPL) utilisé par certaines voitures est un mélange de deux hydrocarbures
                    qui ont pour formules : C₃H₈ et C₄H₁₀.
                  </p>
                  <div className="space-y-2">
                    <p>
                      <span className="font-medium">12.1</span> Donne le nom de chacun de ces deux hydrocarbures ? À
                      quelle famille d'hydrocarbures appartiennent-ils ?
                    </p>
                    <p>
                      <span className="font-medium">12.2</span> Écris l'équation-bilan de la combustion complète de
                      chacun des deux hydrocarbures qui constituent le GPL
                    </p>
                    <p>
                      <span className="font-medium">12.3</span> Une voiture a une consommation moyenne de 10,5 L de GPL
                      (liquide) aux 100 km. La masse volumique du GPL liquide est de 0,56 Kg.L⁻¹. On considère que le
                      GPL est constitué, en masse, de 50% de C₃H₈ et de 50% de C₄H₁₀. Calcule, pour un kilomètre
                      parcouru et pour chacun de ces deux hydrocarbures, le volume de dioxyde de carbone produit.
                    </p>
                    <p>
                      <span className="font-medium">12.4</span> La même voiture fonctionnant à l'essence a une
                      consommation de 8,5 L aux 100 km et, pour 1 km parcouru, dégage dans l'atmosphère un volume de
                      dioxyde de carbone de 108 L. Compare la pollution au dioxyde de carbone produit par le GPL et par
                      l'essence.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
       
      </div>
    </div>
  )
}
