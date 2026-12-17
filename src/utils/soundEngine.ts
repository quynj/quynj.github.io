/**
 * 零外部音频依赖的 Web Audio API 声音合成引擎
 * - 粉红噪音 + 低通滤波 -> 柔和雨声
 * - 低频正弦波双振荡器 -> 飞船环境低频氛围音
 * - 短促三角波 + 带通滤波噪声 -> 机械键盘青/茶轴敲击声
 * - 双音上扬正弦波 -> 扭蛋机开奖音效
 */
class SoundEngine {
  private ctx: AudioContext | null = null

  // 雨声节点
  private rainSource: AudioBufferSourceNode | null = null
  private rainGain: GainNode | null = null

  // 飞船氛围音节点
  private droneOsc1: OscillatorNode | null = null
  private droneOsc2: OscillatorNode | null = null
  private droneGain: GainNode | null = null

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext
      this.ctx = new AudioCtx()
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume()
    }
    return this.ctx
  }

  /** 开启/关闭 粉红噪音模拟雨声 */
  public toggleRain(enable: boolean, volume: number): void {
    const ctx = this.ensureContext()
    if (!enable) {
      if (this.rainGain && this.rainSource) {
        this.rainGain.gain.setTargetAtTime(0, ctx.currentTime, 0.15)
        const src = this.rainSource
        this.rainSource = null
        window.setTimeout(() => {
          try {
            src.stop()
          } catch {
            // 已停止
          }
        }, 400)
      }
      return
    }

    if (this.rainSource) {
      this.setRainVolume(volume)
      return
    }

    // 生成 4 秒粉红噪音 Buffer
    const bufferSize = ctx.sampleRate * 4
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    let b0 = 0,
      b1 = 0,
      b2 = 0,
      b3 = 0,
      b4 = 0,
      b5 = 0,
      b6 = 0

    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1
      b0 = 0.99886 * b0 + white * 0.0555179
      b1 = 0.99332 * b1 + white * 0.0750759
      b2 = 0.969 * b2 + white * 0.153852
      b3 = 0.8665 * b3 + white * 0.3104856
      b4 = 0.55 * b4 + white * 0.5329522
      b5 = -0.7616 * b5 - white * 0.016898
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.055
      b6 = white * 0.115926
    }

    const source = ctx.createBufferSource()
    source.buffer = buffer
    source.loop = true

    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 1150

    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0, ctx.currentTime)
    gain.gain.setTargetAtTime(volume * 0.65, ctx.currentTime, 0.25)

    source.connect(filter)
    filter.connect(gain)
    gain.connect(ctx.destination)
    source.start()

    this.rainSource = source
    this.rainGain = gain
  }

  public setRainVolume(volume: number): void {
    if (this.ctx && this.rainGain) {
      this.rainGain.gain.setTargetAtTime(volume * 0.65, this.ctx.currentTime, 0.08)
    }
  }

  /** 开启/关闭 飞船低频氛围音 */
  public toggleDrone(enable: boolean, volume: number): void {
    const ctx = this.ensureContext()
    if (!enable) {
      if (this.droneGain && this.droneOsc1 && this.droneOsc2) {
        this.droneGain.gain.setTargetAtTime(0, ctx.currentTime, 0.2)
        const o1 = this.droneOsc1
        const o2 = this.droneOsc2
        this.droneOsc1 = null
        this.droneOsc2 = null
        window.setTimeout(() => {
          try {
            o1.stop()
            o2.stop()
          } catch {
            // 已停止
          }
        }, 500)
      }
      return
    }

    if (this.droneOsc1) {
      this.setDroneVolume(volume)
      return
    }

    const osc1 = ctx.createOscillator()
    const osc2 = ctx.createOscillator()
    osc1.type = 'sine'
    osc2.type = 'triangle'
    osc1.frequency.value = 55 // 低音 A1
    osc2.frequency.value = 55.6 // 轻微失谐制造呼吸拍频

    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 140

    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0, ctx.currentTime)
    gain.gain.setTargetAtTime(volume * 0.28, ctx.currentTime, 0.35)

    osc1.connect(filter)
    osc2.connect(filter)
    filter.connect(gain)
    gain.connect(ctx.destination)

    osc1.start()
    osc2.start()

    this.droneOsc1 = osc1
    this.droneOsc2 = osc2
    this.droneGain = gain
  }

  public setDroneVolume(volume: number): void {
    if (this.ctx && this.droneGain) {
      this.droneGain.gain.setTargetAtTime(volume * 0.28, this.ctx.currentTime, 0.08)
    }
  }

  /** 清脆机械键盘轴体敲击音效 */
  public playKeyClick(pitchOffset = 0): void {
    const ctx = this.ensureContext()
    const now = ctx.currentTime

    // 1. 段落感高频 Click
    const osc = ctx.createOscillator()
    const oscGain = ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(1600 + pitchOffset * 200, now)
    osc.frequency.exponentialRampToValueAtTime(180, now + 0.032)
    oscGain.gain.setValueAtTime(0.22, now)
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.035)
    osc.connect(oscGain)
    oscGain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + 0.04)

    // 2. 触底短促白噪音 Thock
    const bufferLen = Math.floor(ctx.sampleRate * 0.025)
    const buffer = ctx.createBuffer(1, bufferLen, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < bufferLen; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferLen)
    }
    const noise = ctx.createBufferSource()
    noise.buffer = buffer

    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = 2600 + pitchOffset * 400
    filter.Q.value = 1.5

    const noiseGain = ctx.createGain()
    noiseGain.gain.setValueAtTime(0.18, now)
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.025)

    noise.connect(filter)
    filter.connect(noiseGain)
    noiseGain.connect(ctx.destination)
    noise.start(now)
  }

  /** 扭蛋机出蛋清脆音效 */
  public playGachaPop(): void {
    const ctx = this.ensureContext()
    const now = ctx.currentTime
    const notes = [523.25, 659.25, 783.99] // C5 - E5 - G5

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      const t = now + idx * 0.065
      osc.frequency.setValueAtTime(freq, t)
      gain.gain.setValueAtTime(0.001, t)
      gain.gain.linearRampToValueAtTime(0.16, t + 0.015)
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(t)
      osc.stop(t + 0.24)
    })
  }
}

export const soundEngine = new SoundEngine()