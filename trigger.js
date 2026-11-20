// Helps create and set off `AudioParam` ADSR envelopes.
export function trigger(target) {
  // Will also accept a `GainNode` argument.
  const { context } = target
  const param = target instanceof AudioParam ? target : target?.gain

  function on(peak = 1, attack = 0.1, decay = 0.1, sustain = 1) {
    const { currentTime } = context

    param.cancelScheduledValues(0)
    param.linearRampToValueAtTime(peak, currentTime + attack)
    param.linearRampToValueAtTime(peak * sustain, currentTime + attack + decay)

    return this
  }

  function off(peak = 0, release = 0.5) {
    const { currentTime } = context

    param.cancelScheduledValues(0)
    param.setValueAtTime(param.value, currentTime)
    param.linearRampToValueAtTime(peak, currentTime + release)

    return this
  }

  return { on, off }
}
